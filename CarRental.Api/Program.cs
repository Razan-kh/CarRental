using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using CarRental.Api.Data;
using CarRental.Api.Models;
using CarRental.Api.Services;
using Microsoft.Extensions.Options;

var builder = WebApplication.CreateBuilder(args);

// Configure options
builder.Services.Configure<JwtSettings>(builder.Configuration.GetSection("Jwt"));

// Add services using extension methods
builder.Services.AddDatabase(builder.Configuration)
                .AddApplicationServices()
                .AddSwaggerDocumentation();

builder.Services.AddControllers();

// JWT authentication
builder.Services.AddJwtAuthentication(builder.Services.BuildServiceProvider()
    .GetRequiredService<IOptions<JwtSettings>>());

var app = builder.Build();

// Ensure DB
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();
}

// Middleware
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

app.Run();