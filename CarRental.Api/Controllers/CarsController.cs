using Microsoft.AspNetCore.Mvc;
using CarRental.Api.Models;
using CarRental.Api.DTOs;
using CarRental.Api.Services;
using System.Security.Claims;

namespace CarRental.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CarsController : ControllerBase
{
    private readonly CarsService _carsService;

    public CarsController(CarsService carsService)
    {
        _carsService = carsService;
    }

    [HttpGet]
    public async Task<IActionResult> GetCars()
    {
        var cars = await _carsService.GetCarsAsync();
        return Ok(cars);
    }

    [HttpPost("search")]
    public async Task<IActionResult> SearchCars([FromBody] CarFilter filter)
    {
        var cars = await _carsService.SearchCarsAsync(filter);
        return Ok(cars);
    }

    [HttpPost("book")]
    public async Task<IActionResult> BookCar([FromBody] Booking booking)
    {
        var userIdClaim = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier);
        if (userIdClaim == null) return Unauthorized();

        var userId = int.Parse(userIdClaim.Value);
        var (success, message) = await _carsService.BookCar(booking, userId);

        if (!success) return BadRequest(message);
        return Ok(new { message });
    }
}