# book C# 11 and .NET 7 - Modern Cross-Platform Development Fundamentals, Seventh Edition - Mark J Price - followed by Apps and Services with .NET 7

https://github.com/markjprice/cs11dotnet7/tree/main/
vscode 


NET Interactive Notebooks/GitHub Codespaces

Windows Nano Server is a lightweight, 64-bit server operating system: 175mb compressed

Vs code ext: C# for Visual Studio Code, MSBuild project tools, humao.rest-client, icsharpcode.ilspy-vscode

NET MAUI:unified

`dotnet --list-sdks/--list-runtimes`

runtime:“coreclr” and “mono.”

Roslyn-> IL-> JIT


Gone
```
using System;
namespace HelloCS
class Program
static void Main(string[] args)
```

 global namespace imports : Generic, IO, linq, http, thread


 `Console.WriteLine(Environment.CurrentDirectory // Environment.OSVersion.VersionString);`



 DuckDuckGo.com  > `!so securestring`


dotnet watch 

## prop group
Microsoft.NET.Sdk
```
<TargetFramework>net7.0</TargetFramework>
<ImplicitUsings>enable</ImplicitUsings>
<Nullable>enable</Nullable>
<LangVersion>11</LangVersion>
```

```
<Using Include="System.Numerics" />
</ItemGroup>

<Using Include="System.Console" Static="true" />
```

## reflect
```
myApp = Assembly.GetEntryAssembly();
foreach (AssemblyName name in myApp.GetReferencedAssemblies()) {a = Assembly.Load(name);foreach (TypeInfo t in a.DefinedTypes) {t.GetMethods()}}
```


`{nameof(heightInMetres)}`, `string horizontalLine = new('-', count: 74);`


`else if (OperatingSystem.IsBrowser()) // if (OperatingSystem.IsWindows()) `

`#if NET7_0_ANDROID`

## String / numbers
```
string json = $$"""
{
"first_name":

string xml = """
<person


int decimalNotation = 2_000_000;

decimal c = 0.1M; // M suffix means a decimal literal value


Console.WriteLine( format: "{0} {1} lived in {2}, {3}.", arg0: "Roger", arg1: "Cevung",
//or better
format: "{0} {1} lived in {2}, {3} and worked in the {4} team at {5}.", "Roger"
//or
Console.WriteLine($"{numberOfApples}
```

enum
```
(ConsoleColor)Enum.Parse(
enumType: typeof(ConsoleColor),
value: args[0],
ignoreCase: true)

-----

[Flags]
public enum WondersOfTheAncientWorld : byte
{
None = 0b_0000_0000, // i.e. 0
GreatPyramidOfGiza = 0b_0000_0001, // i.e. 1
HangingGardensOfBabylon = 0b_0000_0010, // i.e. 2
StatueOfZeusAtOlympia = 0b_0000_0100, // i.e. 4


bob.BucketList =
WondersOfTheAncientWorld.HangingGardensOfBabylon
| WondersOfTheAncientWorld.MausoleumAtHalicarnassus;

```

`catch (FormatException) when (amount.Contains("$"))`


checked
{

Tuples
`public (string Name, int Number) GetNamedFruit()`

`public void Deconstruct(out string? name, out DateTime dob, out WondersOfTheAncientWorld fav)`


`public static bool operator +(Person p1, Person p2)`

`~ObjectWithUnmanagedResources() // Finalizer aka destructor`

Dispose()

`using (ObjectWithUnmanagedResources thing = new())`



`Complex c1 = new(real: 4, imaginary: 2);`

`Random.Shared.Next(minValue: 1, maxValue: 7);`


string line = new('-', count: 73);
WriteLine(line);


### regex
```
Regex ageChecker = new(@"\d");
if (ageChecker.IsMatch(input))
```

#### `StringSyntaxAttribute`

`StringSyntaxAttribute` identifies the expected syntax of a string so editors such as Visual Studio can provide syntax highlighting and validation. For example, annotate a parameter that expects a regular expression:

```csharp
using System.Diagnostics.CodeAnalysis;

public void MyMethod(
    [StringSyntax(StringSyntaxAttribute.Regex)] string regexPattern)
{
    // Method implementation
}
```

Other syntax identifiers include `CompositeFormat`, `DateTime`, `Enum`, `Json`, `Uri`, and `Xml`.


## Connect

`HttpResponseMessage response = await client.GetAsync("http://www.apple.com/");`

## Network

Use `System.Net` for addresses and DNS, `System.Net.Http` for HTTP, `System.Net.Mail` for SMTP, and `System.Net.NetworkInformation` for network status and diagnostics. Prefer `HttpClient` for HTTP work in modern .NET; `WebClient`, `FtpWebRequest`, and `HttpWebRequest` are legacy APIs.

### DNS and IP addresses (`System.Net`)

```csharp
using System.Net;

IPAddress[] addresses = await Dns.GetHostAddressesAsync("example.com");
foreach (IPAddress address in addresses)
{
    Console.WriteLine(address);
}

Uri site = new("https://example.com/path");
Console.WriteLine(site.Host); // example.com
```

### HTTP (`System.Net.Http`)

Reuse `HttpClient` rather than creating one for every request. `GetStringAsync` is convenient when only the response body is needed; use `HttpResponseMessage` when you need to inspect status or headers.

```csharp
using System.Net.Http;

using HttpClient client = new();
using HttpResponseMessage response = await client.GetAsync("https://example.com");
response.EnsureSuccessStatusCode();
string html = await response.Content.ReadAsStringAsync();
Console.WriteLine($"{(int)response.StatusCode} {response.StatusCode}");
```

### Network diagnostics (`System.Net.NetworkInformation`)

```csharp
using System.Net.NetworkInformation;

Ping ping = new();
PingReply reply = await ping.SendPingAsync("example.com");
Console.WriteLine($"{reply.Status}, {reply.RoundtripTime} ms");

Console.WriteLine($"Network available: {NetworkInterface.GetIsNetworkAvailable()}");
```

`NetworkChange` can notify an application when network connectivity or an address changes. `IPStatus` describes the result of a ping. `TcpStatistics` provides TCP connection and traffic statistics through network interfaces.

### FTP and email

`FtpWebRequest`, `FtpWebResponse`, and `FtpStatusCode` are older FTP APIs. For new applications, use a maintained FTP library or service client. For email, `System.Net.Mail` provides `MailMessage` and `Attachment`; `SmtpClient` is retained for compatibility and is not recommended for new development. A third-party mail library or email service is generally a better choice.


## Switch
```

message = animal switch
{
Cat fourLeggedCat when fourLeggedCat.Legs == 4 => $""
```


matchers

`[var firstItem, ..,var lastItem]`, `[_]`

`is null`

// throw if null
` Hire(Person manager!!, Person employee!!)`

## loops
`foreach (string name in names)`


## Collections

new[,]

GetLowerBound(0)


Random.Shared.NextBytes(binaryObject);
string encoded = ToBase64String(binaryObject);


public record struct DisplacementVector(int X, int Y);



System
.Collections
.Concurrent's
BlockingCollection,
ConcurrentDictionary,
ConcurrentQueue


ImmutableArray,
ImmutableDictionary,
ImmutableList,
ImmutableQueue


`PriorityQueue<string, int> vaccine = new();`


SortedList<TKey, TValue>, SortedDictionary<TKey, TValue> , SortedSet<T>

cities.ToImmutableList();

### Using memory efficiently with spans

`Span<T>` is a view over a contiguous region of memory. It lets you work with part of an array (or other supported memory) without copying that part into a new array. A span is a `ref struct`, so it stays on the stack and cannot be stored in fields, boxed, or used across `await` or `yield` boundaries.

```csharp
int[] values = [10, 20, 30, 40, 50];

// A view over elements at index 1 and 2; no new array is created.
Span<int> middle = values.AsSpan(1, 2);
middle[0] = 99; // Changes values[1] as well.

Console.WriteLine(string.Join(", ", values)); // 10, 99, 30, 40, 50
```

Use `ReadOnlySpan<T>` when the data should only be read. Spans are useful for parsing and processing slices of buffers while avoiding temporary allocations. If a memory view must be stored on the heap or survive an `await`, use `Memory<T>` or `ReadOnlyMemory<T>` instead.

### Indexes from the start or end

`Index` represents a position in a sequence. Use an integer for a position counted from the start, or the `^` operator to count from the end. The two forms below are equivalent in each pair:

```csharp
// Three positions from the start.
Index i1 = new(value: 3);
Index i2 = 3; // Uses the implicit int conversion.

// Five positions from the end.
Index i3 = new(value: 5, fromEnd: true);
Index i4 = ^5;
```

An `Index` can be used with arrays and spans, for example `values[^1]` to access the last element.

### Ranges

`Range` represents a slice using a start index and an exclusive end index. You can construct one explicitly or use the `..` range operator:

```csharp
Range r1 = new(start: new Index(3), end: new Index(7));
Range r2 = new(start: 3, end: 7); // Uses implicit int-to-Index conversions.
Range r3 = 3..7;                  // C# 8.0 or later.

Range r4 = Range.StartAt(3); // From index 3 to the end.
Range r5 = 3..;              // Same range using the operator.

Range r6 = Range.EndAt(3); // From the beginning up to index 3.
Range r7 = ..3;            // Same range using the operator.
```

Ranges can slice arrays and spans, such as `values[3..7]`, which selects indexes 3 through 6.

## Prop
```
public string Greeting => $"{Name} says 'Hello!'";
public required string? Isbn { get; set; }

public string? FirstName { get; init; }
```
## Date
DateTime.Parse

TryParse(input, out <DataType> count)


## logging
using System.Diagnostics; 

```
TextWriterTraceListener logFile = new(File.CreateText(logPath));
Trace.Listeners.Add(logFile);


Trace.WriteLine("
```


## File
```
ConfigurationBuilder builder = new();
builder.SetBasePath(Directory.GetCurrentDirectory());
builder.AddJsonFile("appsettings.json", optional: true, reloadOnChange: true);
IConfigurationRoot configuration = builder.Build();
configuration.GetSection("PacktSwitch").Bind(ts);



string newFolder = Combine(GetFolderPath(SpecialFolder.Personal), "NewFolder");
DriveInfo drive in DriveInfo.GetDrives()


FileStream file = File.Open(pathToFile,
FileMode.Open, FileAccess.Read, FileShare.Read)

 FileStream, MemoryStream,
BufferedStream, GZipStream, and SslStream,



xml = XmlWriter.Create(xmlFileStream,
new XmlWriterSettings { Indent = true });
xml.WriteStartElement("callsigns"



List<Person>? loadedPeople =
xs.Deserialize(xmlLoad) as List<Person>;


<PackageReference Include="Newtonsoft.Json" Version="13.0.1" />

Newtonsoft.Json.JsonSerializer jss = new();
// serialize the object graph into a string
jss.Serialize(jsonStream, people)


using FastJson = System.Text.Json.JsonSerializer;
await FastJson.DeserializeAsync(utf8Json: jsonLoad, returnType: typeof(List<Person>)) as List<Person>;

```

### Compress files with GZipStream and BrotliStream

Wrap a destination stream with a compression stream to compress while copying. Dispose the compressor to finish writing the compressed data. To decompress, wrap the compressed input stream with the matching stream type and copy its contents to a new file.

```csharp
using System.IO.Compression;

static async Task CompressAsync(
    string sourcePath,
    string compressedPath,
    Func<Stream, Stream> createCompressor)
{
    await using FileStream source = File.OpenRead(sourcePath);
    await using FileStream destination = File.Create(compressedPath);
    await using Stream compressor = createCompressor(destination);
    await source.CopyToAsync(compressor);
} // Disposing compressor finalizes the compressed data.

static async Task DecompressAsync(
    string compressedPath,
    string destinationPath,
    Func<Stream, Stream> createDecompressor)
{
    await using FileStream source = File.OpenRead(compressedPath);
    await using Stream decompressor = createDecompressor(source);
    await using FileStream destination = File.Create(destinationPath);
    await decompressor.CopyToAsync(destination);
}

await CompressAsync("notes.txt", "notes.txt.gz",
    stream => new GZipStream(stream, CompressionMode.Compress));
await DecompressAsync("notes.txt.gz", "notes-restored.txt",
    stream => new GZipStream(stream, CompressionMode.Decompress));

await CompressAsync("notes.txt", "notes.txt.br",
    stream => new BrotliStream(stream, CompressionMode.Compress));
await DecompressAsync("notes.txt.br", "notes-brotli-restored.txt",
    stream => new BrotliStream(stream, CompressionMode.Decompress));
```

Use the same format to decompress as you used to compress: `GZipStream` for GZip data and `BrotliStream` for Brotli data.

## Ex
ArgumentNullException.ThrowIfNull(accountName);


## events
delegate int DelegateWithMatchingSignature(string s);   
DelegateWithMatchingSignature d = new(p1.MethodIWantToCall);


public delegate void EventHandler(object? sender, EventArgs e);

public EventHandler? Shout;
Shout?.Invoke(this, EventArgs.Empty);

## OOps
![C# access modifiers and their accessibility](image.png)

`public sealed override void Sing(){}`

`public new void Display(){} // hide parent`

`if (aliceInPerson is Employee)`

`Employee? aliceAsEmployee = aliceInPerson as Employee;`


`<TreatWarningsAsErrors>true</TreatWarningsAsErrors>`

```
public static class StringExtensions
{
public static bool IsValidEmail(this string input)


<PackageReference Include="StyleCop.Analyzers" Version="1.2.0-
beta.435">
#pragma warning disable SA1200 
nint (native signed integer) 
```

### Common .NET interfaces

| Interface | Main member(s) | Purpose |
| --- | --- | --- |
| `IComparable` | `CompareTo(other)` | Lets a type define its natural ordering, for example for sorting its instances. |
| `IComparer` | `Compare(first, second)` | Lets a separate type define an ordering for instances of another type. |
| `IDisposable` | `Dispose()` | Provides deterministic cleanup of resources; use `using` where appropriate. |
| `IFormattable` | `ToString(format, culture)` | Formats an object's value using a format string and culture. |
| `IFormatter` | `Serialize(stream, object)`, `Deserialize(stream)` | Converts objects to and from a byte stream. |
| `IFormatProvider` | `GetFormat(type)` | Supplies culture- or context-specific formatting information. |


## Package
`<RuntimeIdentifiers> win10-x64;osx-x64;osx.11.0-arm64;linux-x64;linux-arm64 </RuntimeIdentifiers>`

`dotnet publish -r win10-x64 -c Release --no-self-contained /p:PublishSingleFile=true -p:PublishTrimmed=True -p:TrimMode=Link`


### Reverse-engineering tools

| Type | Product | Description |
| --- | --- | --- |
| Decompiler | dotPeek | .NET decompiler from JetBrains. |
| Obfuscator | DotNetObfuscator | Obfuscates .NET assemblies. |



- **SoftICE** — debugger that runs beneath the operating system, usually in a VM.
- **WinDbg** — debugger with detailed knowledge of Windows internals.
- **IDA Pro** — disassembler used by professional malware analysts.
- **Hex-Rays** — C decompiler plugin for IDA Pro.
- **DeDe** — Delphi decompiler.
- **dotPeek** — .NET decompiler from JetBrains.
- **VMware** — virtual machine product.


dotnet tool install -g upgrade-assistant


## Data

Choose an Entity Framework Core provider package that matches the database you use:

| Data store | NuGet package |
| --- | --- |
| SQL Server 2012 or later | `Microsoft.EntityFrameworkCore.SqlServer` |
| SQLite 3.7 or later | `Microsoft.EntityFrameworkCore.SQLite` |
| In-memory | `Microsoft.EntityFrameworkCore.InMemory` |
| Azure Cosmos DB SQL API | `Microsoft.EntityFrameworkCore.Cosmos` |
| MySQL | `MySQL.EntityFrameworkCore` |
| Oracle DB 11.2 or later | `Oracle.EntityFrameworkCore` |
| PostgreSQL | `Npgsql.EntityFrameworkCore.PostgreSQL` |

`sqlite3 Northwind.db -init Northwind4SQLite.sql`

 https://sqlitestudio.pl


dotnet tool install --global dotnet-ef

```
dotnet ef dbcontext scaffold "Filename=Northwind.db" Microsoft.EntityFrameworkCore.Sqlite --table Categories --table Products --outputdir AutoGenModels --namespace WorkingWithEFCore.AutoGen --dataannotations --context Northwind
```


 ```
 <ItemGroup>
<None Update="Northwind.db">
<CopyToOutputDirectory>PreserveNewest</CopyToOutputDirectory>
</None>
</ItemGroup>


Northwind : DbContext
{
public DbSet<Category>? Categories { get; set;
public DbSet<Product>? Products { get; set; }
protected override void OnConfiguring(
DbContextOptionsBuilder optionsBuilder)


[Column(TypeName = "money",
Name = "UnitPrice")]
[RegularExpression(expression)]
[StringLength(50)]


modelBuilder.Entity<Product>()
.Property(product => product.ProductName)
.IsRequired()
.HasMaxLength(40);


// defines a navigation property for related rows
public virtual ICollection<Product> Products { get; set; }
 ```


 get
 ```
 using (Northwind db = new())
{
IQueryable<Category>? categories = db.Categories?.Include(c => c.Products);
if ((categories is null) || (!categories.Any()))
...
foreach (Category c in categories)
{
...
}
}

IQueryable<Product>? products = db.Products?
.Where(product => product.Cost > price)
.OrderByDescending(product => product.Cost);


IQueryable<Product>? products = db.Products?
.Where(p => EF.Functions.Like(p.ProductName, $"%{input}%"));


Product? p = db.Products?.FirstOrDefault(
p => p.ProductId == (int)(EF.Functions.Random() * rowCount));



 ```


• Eager loading: Load data early.
• Lazy loading: Load data automatically just before it is needed.
• Explicit loading: Load data manually.

These terms describe **when Entity Framework Core loads related data**. For example, a blog has a collection of posts.

- **Eager loading:** Load posts as part of the query for the blog using `Include`.

  ```csharp
  Blog blog = await db.Blogs
      .Include(b => b.Posts)
      .SingleAsync(b => b.Id == 1);
  ```

- **Lazy loading:** Load posts automatically when the `Posts` property is accessed. In EF Core, this requires configuring lazy loading, such as with proxies.

  ```csharp
  // With lazy loading configured:
  Blog blog = await db.Blogs.SingleAsync(b => b.Id == 1);
  int postCount = blog.Posts.Count; // Access triggers a database query.
  ```

- **Explicit loading:** Load posts later by asking the context to fetch them.

  ```csharp
  Blog blog = await db.Blogs.SingleAsync(b => b.Id == 1);

  await db.Entry(blog)
      .Collection(b => b.Posts)
      .LoadAsync();
  ```

  ### update/insert/del write db
  db.Products.Add(p)
```
int affected = db.SaveChanges(); Async


db.Products.RemoveRange(products)


await db.Products.ExecuteDeleteAsync()


.ExecuteUpdateAsync(s => s.SetProperty(
p => p.UnitPrice, // Selects the property to update.
p => p.UnitPrice * 0.1));


using (IDbContextTransaction t = db.Database.BeginTransaction())
```


CAP

![alt text](image-1.png)
![alt text](image-2.png)
![alt text](image-3.png)



join

```
db.Categories.Join(
inner: db.Products,
outerKeySelector: category => category.CategoryId,
innerKeySelector: product => product.CategoryId,
resultSelector: (c, p) =>
new { c.CategoryName, p.ProductName, p.ProductId });
```


count
```
(db.Products.TryGetNonEnumeratedCount(out int countDbSet))
```

### LINQ
| Method(s) | Description |
| --- | --- |
| First, FirstOrDefault, Last,LastOrDefault | Get the first or last item in the sequence or throw an exception, or return the default value for the type, for example, 0 for an int and null for a reference type, if there is not a first or last item. |
| Where | Return a sequence of items that match a specified filter. |
| Single, SingleOrDefault | Return an item that matches a specified filter or throw an exception, or return the default value for the type if there is not exactly one match. |
| ElementAt, ElementAtOrDefault | Return an item at a specified index position or throw an exception, or return the default value for the type if there is not an item at that position. Introduced in .NET 6 are overloads that can be passed an Index instead of an int, which is more efficient when working with Span<T> sequences. |
| Select, SelectMany | Project items into a different shape, that is, a different type, and flatten a nested hierarchy of items. |
| OrderBy, OrderByDescending, ThenBy, ThenByDescending | Sort items by a specified field or property. |
| Order, OrderDescending | Sort items by the item itself. Introduced in .NET 7. |
| Reverse | Reverse the order of the items. |
| GroupBy, GroupJoin, Join | Group and/or join two sequences |
| Skip, SkipWhile | Skip a number of items, or skip while an expression is true. |
| Take, TakeWhile | Take a number of items, or take while an expression is true. Introduced in .NET 6 is an overload that can be passed a Range, for example, Take(range: 3..^5) meaning take a subset starting 3 items in from the start and ending 5 items in from the end, or instead of Skip(4) you could use Take(4..). |
| Aggregate, Average, Count, LongCount, Max, Min, Sum | Calculate aggregate values. |
| TryGetNonEnumeratedCount | Count() checks if a Count property is implemented on the sequence and returns its value, or it enumerates the entire sequence to count its items. Introduced in .NET 6 is this method, which only checks for Count; if it is missing, it returns false and sets the out parameter to 0 to avoid a potentially poor-performing operation. |
| All, Any, Contains | Return true if all or any of the items match the filter, or if the sequence contains a specified item. |
| Cast<T> | Cast items into a specified type. It is useful to convert nongeneric objects to a generic type in scenarios where the compiler would otherwise complain. |
| OfType<T> | Remove items that do not match a specified type. |
| Distinct | Remove duplicate items. |
| Except, Intersect, Union | Perform operations that return sets. Sets cannot have duplicate items. Although the inputs can be any sequence and so the inputs can have duplicates, the result is always a set. |
| DistinctBy, ExceptBy,IntersectBy, UnionBy, MinBy,MaxBy | Allow the comparison to be performed on a subset of the item rather than the entire item. For example, instead of removing duplicates with Distinct by comparing an entire Person object, you could remove duplicates with DistinctBy by comparing just their LastName and DateOfBirth. |
| Chunk | Divide a sequence into sized batches. |
| Append, Concat, Prepend | Perform sequence-combining operations. |
| Zip | Perform a match operation on two or three sequences based on the position of items, for example, the item at position 1 in the first sequence matches the item at position 1 in the second sequence. |
| ToArray, ToList, ToDictionary,ToHashSet, ToLookup | Convert the sequence into an array or collection. These are the only extension methods that force the execution of a LINQ expression immediately rather than wait for deferred execution, which you will learn about shortly |

| Method | Description |
| --- | --- |
| Empty<T> | Returns an empty sequence of the specified type T. It is useful for passing an empty sequence to a method that requires an IEnumerable<T>. |
| Range | Returns a sequence of integers from the start value with count items. For example, Enumerable.Range(start: 5, count: 3) would contain the integers 5, 6, and 7. |
| Repeat | Returns a sequence that contains the same element repeated count times. For example, Enumerable.Repeat(element: "5", count: 3) would contain the string values "5", "5", and "5". |

var pagingQuery = products.OrderBy(p => p.ProductId)
.Skip(currentPage * pageSize).Take(pageSize);



```
var query = from name in names
    where name.Length > 4
    orderby name.Length, name
    select name;



public static decimal? Mode(
this IEnumerable<decimal?> sequence)
{
var grouped = sequence.GroupBy(item => item);
var orderedGroups = grouped.OrderByDescending(
group => group.Count());
return orderedGroups.FirstOrDefault()?.Key;
}
```

 await db.Customers.FirstOrDefaultAsync
(c => c.CustomerId == id)
## Asp net core

CMSs that support modern .NET include Optimizely Content Cloud, Piranha CMS, and
Orchard Core.

### Registering ASP.NET Core services

Register services with `builder.Services` before calling `builder.Build()`:

| Method | Services it registers |
| --- | --- |
| `AddMvcCore()` | Minimum MVC services for routing requests and invoking controllers. Most applications need additional services. |
| `AddAuthorization()` | Authorization services. Add authentication separately when the application needs to identify users. |
| `AddDataAnnotations()` | MVC data annotations support. |
| `AddCacheTagHelper()` | MVC cache tag helper service. |
| `AddRazorPages()` | Razor Pages services; includes the MVC Core, authorization, data annotations, and cache tag helper services. |
| `AddApiExplorer()` | API explorer service, commonly used to describe Web APIs. |
| `AddCors()` | CORS services for configuring cross-origin requests. |
| `AddControllers()` | Controller services for APIs, including MVC Core, authorization, data annotations, cache tag helpers, API explorer, CORS, and formatter mappings. |
| `AddControllersWithViews()` | Controller and view services for MVC websites, including the controller services above and view support. |
| `AddViews()` | Support for `.cshtml` views and their default conventions. |
| `AddRazorViewEngine()` | Razor view engine services, including `@` symbol processing. |
| `AddMvc()` | Broad MVC registration. Prefer the more specific registration method your app needs; `AddMvc()` is mainly retained for compatibility. |
| `AddDbContext<TContext>()` | Registers the EF Core `DbContext` and its optional configuration. |

Example for a Razor Pages app:

```csharp
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddRazorPages();

var app = builder.Build();
app.MapRazorPages();
app.Run();
```

`AddNorthwindContext` in the source material is a project-specific extension method for registering that app's `NorthwindContext`; it is not a built-in ASP.NET Core method.


HTTP has evolved to address performance bottlenecks:

HTTP/1.1 → sequential requests, persistent connections.
HTTP/2 → multiplexing, header compression, binary framing.
HTTP/3 → QUIC transport, independent streams, faster recovery.



```
var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();
if (!app.Environment.IsDevelopment())
{
app.UseHsts();
}
app.UseHttpsRedirection();
app.MapGet("/", () => "Hello World!");
app.UseDefaultFiles(); // index.html, default.html, and so on
builder.Services.AddRazorPages();
app.MapRazorPages();
app.UseStaticFiles();
app.Run();
```



razor
```
@{
Layout = "_Layout";
}
@page
@functions
{
public string?
... OnGet()
{
Model.DayName


----


public class SuppliersModel : PageModel

onget() {ViewData["Title"]}


@if (Model.Suppliers is not null)
{
@foreach(

    @addTagHelper *, Microsoft.AspNetCore.Mvc.TagHelpers
```


### middleware
```
app.Use(async (HttpContext context, Func<Task> next) =>
{
RouteEndpoint? rep = context.GetEndpoint() as RouteEndpoint;
if (rep is not null)
{
WriteLine($"Endpoint name: {rep.DisplayName}");
WriteLine($"Endpoint route pattern: {rep.RoutePattern.RawText}");
}
if (context.Request.Path == "/bonjour")
{....
await next();




```

`dotnet new mvc  --auth IndividualB2C/SingleOrg/MultiOrgWindows/Individual  --use-local-db r --razorruntime-compilation -f net7.0`

### HTTP 3
Linux; you can install QUIC support using sudo apt install libmsquic

QUIC rather than the older and less efficient Transmission Control Protocol (TCP).

builder.Services.AddRequestDecompression();

app.UseRequestDecompression();


```
builder.WebHost.ConfigureKestrel((context, options) =>
{
options.ListenAnyIP(5001, listenOptions =>
{
listenOptions.Protocols = HttpProtocols.Http1AndHttp2AndHttp3;
listenOptions.UseHttps(); // HTTP/3 requires secure connections
});
});
```


### razor
```
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDefaultIdentity<IdentityUser>(options =>
options.SignIn.RequireConfirmedAccount = true)


app.UseAuthentication();
app.UseAuthorization();
endpoints.MapControllerRoute(
name: "default",
pattern: "{controller=Home}/{action=Index}/{id?}");

 : Controller
 [HttpPost]
public IActionResult Index(Thing thing)
{
return View();



using System.ComponentModel.DataAnnotations;
```

```
@RenderBody()



@Html.ActionLink(linkText: "View our privacy policy.",
action: "Privacy", controller: "Index")

[Route("private")]
[Authorize(Roles = "Administrators")]
[ResponseCache(Duration = 10 /* seconds */,
Location = ResponseCacheLocation.Any)]
.AddRoles<IdentityRole>() // enable role management


builder.Services.AddOutputCache(options =>
{
options.DefaultExpirationTimeSpan = TimeSpan.FromSeconds(10);
});

```


### http redirects

301: Permanent redirect, the resource has moved permanently to a new location. Clients and caches store the new URL and stop requesting the old one. 

302: Temporary redirect, the resource is temporarily located somewhere else. Clients continue to request the original URL in the future. 

307: Temporary redirect, preserves the HTTP method (e.g., POST). 

308: Permanent redirect, preserves the original request method. 


Understanding these codes is important for maintaining the integrity of the website and providing a good user experience. 

304 Not Modified


### web api
```
// GET /weatherforecast/7
[HttpGet(template: "{days:int}", Name = "GetWeatherForecast")] // Url.RouteUrl("GetWeatherForecast
public IEnumerable<WeatherForecast> Get(int days) // new method

---


builder.Services.AddControllers(options =>
{
foreach (IOutputFormatter formatter in options.OutputFormatters)



app.UseSwagger();
app.UseSwaggerUI(c =>
{
c.SwaggerEndpoint("/swagger/v1/swagger.json",
"Northwind Service API Version 1");


builder.Services.AddHttpLogging(options =>
{
```

problem
```
ProblemDetails problemDetails = new()
{
Status = StatusCodes.Status400BadRequest,
Type = "https://localhost:5001/customers/failed-to-delete",
Title = $"Customer ID {id} found but failed to delete.",
Detail = "More details like Company Name, Country and so on.",
Instance = HttpContext.Request.Path
};
return BadRequest(problemDetails); // 400 Bad Request
```



client
```
HttpClient client = clientFactory.CreateClient(
name: "Northwind.WebApi");
HttpRequestMessage request = new(
method: HttpMethod.Get, requestUri: uri);
HttpResponseMessage response = await client.SendAsync(request);
IEnumerable<Customer>? model = await response.Content
.ReadFromJsonAsync<IEnumerable<Customer>>()
```

minimal

```
app.MapGet("/weatherforecast", () =>
{
var forecast = Enumerable.Range(1, 5).Select(index =>
new WeatherForecast
(
DateTime.Now.AddDays(index),
Random.Shared.Next(-20, 55),
summaries[Random.Shared.Next(summaries.Length)]
))
.ToArray();
return forecast;
})
.WithName("GetWeatherForecast");
app.Run();
```


### blazor
builder.Services.AddServerSideBlazor();


app.MapBlazorHub();
app.MapFallbackToPage("/_Host");


@page "customers"



<PackageReference Include=
"Microsoft.AspNetCore.Components.WebAssembly"
Version="7.0.0" />
<PackageReference Include=
"Microsoft.AspNetCore.Components.WebAssembly.DevServer"
Version="7.0.0" PrivateAssets="all" />



builder.Services.AddTransient<INorthwindService, NorthwindService>();


![alt text](image-4.png)