namespace TestProject
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services to the container.

            builder.Services.AddControllers();

            var app = builder.Build();

            // Configure the HTTP request pipeline.

            app.UseHttpsRedirection();

            // Enables default file mapping (looks for index.html, default.html, etc.)
            app.UseDefaultFiles();

            app.UseStaticFiles();

            app.MapControllers();

            app.Run();
        }
    }
}