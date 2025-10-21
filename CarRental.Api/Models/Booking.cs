namespace CarRental.Api.Models;

public class Booking
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public int CarId { get; set; }
    public Car Car { get; set; }
    public DateTime FromDate { get; set; }
    public DateTime ToDate { get; set; }
}