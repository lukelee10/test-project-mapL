using Microsoft.AspNetCore.Mvc;
using System.Web;

namespace TestProject.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class FilesController : ControllerBase
    {

        private readonly ILogger<FilesController> _logger;

        public FilesController(ILogger<FilesController> logger)
        {
            _logger = logger;
        }


        [HttpGet]
        /**
            * Fetch the base directory information from the API and return it as a string.
            * This endpoint is called when a GET request is made to '/api/files' without any additional path parameters.
            * It retrieves the base directory of the application using AppContext.BaseDirectory and returns it as a response.
            * Note: The response will be a string representing the base directory of the application.
            * @returns {string} The base directory of the application.
            */
        public string Get()
        {
            return AppContext.BaseDirectory; // Get the base directory of the application
            // return $"current directory: {baseDirectory}";
        }

        // GET api/files/{directory_path}
        // if incoming request is GET api/files/%2Fsome-directory%2Fsubdirectory, then return all contents of the given directory and all subdirectories
        [HttpGet("{directory_path}")]
        public ActionResult<DirInfo> GetById(string directory_path)
        {
            string decodedPath = HttpUtility.UrlDecode(directory_path);
            Console.WriteLine($"Decoded directory path: {decodedPath}");
            var dirInfo = GetDirInfo(decodedPath);
            return Ok(dirInfo);
        }

        private DirInfo GetDirInfo(string path)
        {
            var dirInfo = new DirInfo
            {
                Name = path,
                Files = Directory.GetFiles(path).Select(f => new FileInformation
                {
                    Name = f,
                    Size = new FileInfo(f).Length
                }).ToList(),
                SubDirectories = Directory.GetDirectories(path).Select(d => GetDirInfo(d)).ToList()
            };
            return dirInfo;
        }
    }
}