using Microsoft.AspNetCore.Mvc;
using CarRental.Api.Models;
using CarRental.Api.Data;
using Microsoft.EntityFrameworkCore;

namespace CarRental.Api.controllers;

[ApiController]
[Route("api/[controller]")]
public class CarsController : ControllerBase
{
    private readonly AppDbContext _db;
    public CarsController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> GetCars([FromQuery] string location)
    {
        var cars = await _db.Cars
            .Where(c => string.IsNullOrEmpty(location) || c.Location.Contains(location))
            .ToListAsync();
        return Ok(cars);
    }

    [HttpPost("book")]
    public async Task<IActionResult> BookCar([FromBody] Booking booking)
    {
        _db.Bookings.Add(booking);
        await _db.SaveChangesAsync();
        return Ok(new { message = "Booking created" });
    }
}