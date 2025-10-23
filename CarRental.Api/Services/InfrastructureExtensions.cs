using CarRental.Api.Data;
using CarRental.Api.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace CarRental.Api.Services;

public static class InfrastructureExtensions
{
    public static WebApplicationBuilder AddInfrastructure(this WebApplicationBuilder builder, IConfiguration config)
    {
        AddDatabase(builder, config);
        AddJwt(builder, config);
        AddCors(builder);

        return builder;
    }

    public static WebApplication UseInfrastructure(this WebApplication app)
    {
        UseSwagger(app);
        app.UseCors("AllowFrontend");
        app.UseAuthentication();
        app.UseAuthorization();
        EnsureDatabase(app);

        return app;
    }

    // Private helpers
    private static void AddDatabase(WebApplicationBuilder builder, IConfiguration config)
    {
        builder.Services.AddDbContext<AppDbContext>(opt =>
            opt.UseSqlServer(config.GetConnectionString("DefaultConnection")));
    }

    private static void AddJwt(WebApplicationBuilder builder, IConfiguration config)
    {
        builder.Services.Configure<JwtSettings>(config.GetSection("Jwt"));

        builder.Services.AddJwtAuthentication(
            builder.Services.BuildServiceProvider()
                .GetRequiredService<IOptions<JwtSettings>>());
    }

    private static void AddCors(WebApplicationBuilder builder)
    {
        builder.Services.AddCors(o => o.AddPolicy("AllowFrontend", policy =>
        {
            policy.WithOrigins("http://localhost:5173")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        }));
    }

    private static void UseSwagger(WebApplication app)
    {
        if (app.Environment.IsDevelopment())
        {
            app.UseSwagger();
            app.UseSwaggerUI();
        }
    }

    private static void EnsureDatabase(WebApplication app)
    {
        using var scope = app.Services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
        db.Database.EnsureCreated();
    }
}