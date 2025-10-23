using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using CarRental.Api.Data;
using CarRental.Api.Models;
using CarRental.Api.Services;
using Microsoft.Extensions.Options;

var builder = WebApplication.CreateBuilder(args);

builder.AddInfrastructure(builder.Configuration); 
builder.AddPresentation();

// Add services using extension methods
builder.Services.AddApplicationServices()
                .AddSwaggerDocumentation();

builder.Services.AddControllers();

var app = builder.Build();

app.UseInfrastructure();
app.UsePresentation();

app.Run();