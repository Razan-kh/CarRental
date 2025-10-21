using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.EntityFrameworkCore;
using CarRental.Api.Data;
using CarRental.Api.DTOs;
using CarRental.Api.Models;

public class UserService
{
    private readonly AppDbContext _db;

    public UserService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<User> RegisterAsync(RegisterDto dto)
    {
        if (dto.Password != dto.ConfirmPassword)
            throw new ArgumentException("Passwords do not match");

        if (await _db.Users.AnyAsync(u => u.Email == dto.Email))
            throw new InvalidOperationException("Email already in use");

        var user = new User
        {
            FirstName = dto.FirstName,
            LastName = dto.LastName,
            Email = dto.Email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password),
            PhoneNumber = dto.PhoneNumber,
            DateOfBirth = dto.DateOfBirth,
            AddressLine1 = dto.AddressLine1,
            AddressLine2 = dto.AddressLine2,
            City = dto.City,
            Country = dto.Country,
            DriversLicenseNumber = dto.DriversLicenseNumber
        };

        _db.Users.Add(user);
        await _db.SaveChangesAsync();

        return user; // Simply return the created user
    }
    
    public async Task<User> GetUserByIdAsync(int id)
    {
        return await _db.Users.FindAsync(id);
    }

    public async Task<ProfileDto?> GetUserProfileAsync(int userId)
    {
        var user = await _db.Users.FindAsync(userId);
        if (user == null) return null;

        return new ProfileDto
        {
            FirstName = user.FirstName,
            LastName = user.LastName,
            Email = user.Email,
            PhoneNumber = user.PhoneNumber,
            DateOfBirth = user.DateOfBirth,
            AddressLine1 = user.AddressLine1,
            AddressLine2 = user.AddressLine2,
            City = user.City,
            Country = user.Country,
            DriversLicenseNumber = user.DriversLicenseNumber
        };
    }

    public async Task<(bool Success, string Message)> UpdateUserProfileAsync(int userId, ProfileDto updatedUser)
    {
        var user = await _db.Users.FindAsync(userId);
        if (user == null) return (false, "User not found");

        user.FirstName = updatedUser.FirstName;
        user.LastName = updatedUser.LastName;
        user.PhoneNumber = updatedUser.PhoneNumber;
        user.DateOfBirth = updatedUser.DateOfBirth;
        user.AddressLine1 = updatedUser.AddressLine1;
        user.AddressLine2 = updatedUser.AddressLine2;
        user.City = updatedUser.City;
        user.Country = updatedUser.Country;

        await _db.SaveChangesAsync();
        return (true, "Profile updated successfully");
    }
}