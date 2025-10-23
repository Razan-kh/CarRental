public static class PresentationExtensions
{
    public static WebApplicationBuilder AddPresentation(this WebApplicationBuilder builder)
    {
        builder.Services.AddControllers();
        return builder;
    }

    public static WebApplication UsePresentation(this WebApplication app)
    {
        app.MapControllers();
        return app;
    }
}
