using CarRental.Api.Data;
using CarRental.Api.Models;
using CarRental.Api.DTOs;
using Microsoft.EntityFrameworkCore;

namespace CarRental.Api.Services;

public class CarsService
{
    private readonly AppDbContext _db;

    public CarsService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<List<Car>> GetCarsAsync()
    {
        return await _db.Cars.ToListAsync();
    }

    public async Task<List<Car>> SearchCarsAsync(CarFilter filter)
    {
        var query = _db.Cars.AsQueryable();

        if (!string.IsNullOrEmpty(filter.Location))
            query = query.Where(c => c.Location.Contains(filter.Location));

        if (!string.IsNullOrEmpty(filter.CarType))
            query = query.Where(c => c.Model == filter.CarType);

        if (filter.MinPrice.HasValue)
            query = query.Where(c => c.PricePerDay >= filter.MinPrice.Value);

        if (filter.MaxPrice.HasValue)
            query = query.Where(c => c.PricePerDay <= filter.MaxPrice.Value);

        if (filter.FromDate.HasValue && filter.ToDate.HasValue)
        {
            query = query.Where(c => !_db.Bookings.Any(b =>
                b.CarId == c.Id &&
                b.FromDate < filter.ToDate &&
                b.ToDate > filter.FromDate));
        }

        return await query.ToListAsync();
    }

    public async Task<(bool Success, string Message)> BookCar(Booking booking, int userId)
    {
        booking.UserId = userId;

        var carExists = await _db.Cars.AnyAsync(c => c.Id == booking.CarId);
        if (!carExists) return (false, "Car not found");

        var overlapping = await _db.Bookings.AnyAsync(b =>
            b.CarId == booking.CarId &&
            b.FromDate < booking.ToDate &&
            b.ToDate > booking.FromDate
        );

        if (overlapping) return (false, "Car is already booked for the selected dates");

        _db.Bookings.Add(booking);
        await _db.SaveChangesAsync();

        return (true, "Booking created successfully");
    }
}