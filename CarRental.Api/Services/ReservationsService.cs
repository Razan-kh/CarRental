using CarRental.Api.Data;
using CarRental.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace CarRental.Api.Services;

public class ReservationsService
{
    private readonly AppDbContext _db;
    public ReservationsService(AppDbContext db) => _db = db;

    public async Task<List<Booking>> GetUserReservationsAsync(int userId)
    {
        return await _db.Bookings
            .Include(b => b.Car)
            .Where(b => b.UserId == userId)
            .ToListAsync();
    }

    public async Task<bool> CancelBookingAsync(int id)
    {
        var booking = await _db.Bookings.FindAsync(id);
        if (booking == null) return false;

        _db.Bookings.Remove(booking);
        await _db.SaveChangesAsync();
        return true;
    }
}