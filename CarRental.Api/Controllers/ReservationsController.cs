using Microsoft.AspNetCore.Mvc;
using CarRental.Api.Models;
using CarRental.Api.Data;
using Microsoft.EntityFrameworkCore;
using CarRental.Api.DTOs;
using System.Security.Claims;

namespace CarRental.Api.controllers;

[ApiController]
[Route("api/[controller]")]
public class ReservationsController : ControllerBase
{
    private readonly AppDbContext _db;
    public ReservationsController(AppDbContext db) => _db = db;

    [HttpGet("my-reservations")]
    public async Task<IActionResult> GetUserReservations()
    {
        var userIdClaim = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier);
        if (userIdClaim == null)
            return Unauthorized();

        int userId = int.Parse(userIdClaim.Value);

        var bookings = await _db.Bookings
            .Include(b => b.Car)
            .Where(b => b.UserId == userId)
            .ToListAsync();

        return Ok(bookings);
    }

    [HttpDelete("cancel/{id}")]
    public async Task<IActionResult> CancelBooking(int id)
    {
        var booking = await _db.Bookings.FindAsync(id);
        if (booking == null) return NotFound();
        _db.Bookings.Remove(booking);
        await _db.SaveChangesAsync();
        return Ok(new { message = "Booking cancelled" });
    }
}