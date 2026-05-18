public class DirInfo
{
    public required string Name { get; set; }
    public List<DirInfo>? SubDirectories { get; set; }
    public List<FileInformation>? Files { get; set; }
}