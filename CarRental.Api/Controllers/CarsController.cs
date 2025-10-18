using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class CarsController : ControllerBase
{
    private static readonly object[] SampleCars = new[] {
        new { Id = 1, Make = "Toyota", Model = "Corolla", Year = 2021, PricePerDay = 30 },
        new { Id = 2, Make = "Honda", Model = "Civic", Year = 2020, PricePerDay = 28 },
        new { Id = 3, Make = "BMW", Model = "3 Series", Year = 2022, PricePerDay = 70 }
    };

    [HttpGet]
    public IActionResult Get([FromQuery] string location, [FromQuery] string dateFrom, [FromQuery] string dateTo)
    {
        // In a real app: filter by availability, location, date ranges
        return Ok(SampleCars);
    }
}