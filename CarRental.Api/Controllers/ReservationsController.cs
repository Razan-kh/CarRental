using Microsoft.AspNetCore.Mvc;
using CarRental.Api.Models;
using CarRental.Api.Data;
using Microsoft.EntityFrameworkCore;
using CarRental.Api.DTOs;
using System.Security.Claims;
using CarRental.Api.Services;

namespace CarRental.Api.controllers;

[ApiController]
[Route("api/[controller]")]
public class ReservationsController : ControllerBase
{
    private readonly ReservationsService _service;
    public ReservationsController(ReservationsService service) => _service = service;

    [HttpGet("my-reservations")]
    public async Task<IActionResult> GetUserReservations()
    {
        var userIdClaim = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier);
        if (userIdClaim == null)
            return Unauthorized();

        int userId = int.Parse(userIdClaim.Value);

        var bookings = await _service.GetUserReservationsAsync(userId);
        return Ok(bookings);
    }

    [HttpDelete("cancel/{id}")]
    public async Task<IActionResult> CancelBooking(int id)
    {
        var success = await _service.CancelBookingAsync(id);
        if (!success) return NotFound();

        return NoContent(); 
    }
}