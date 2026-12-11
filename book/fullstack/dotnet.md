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
```


## Connect

`HttpResponseMessage response = await client.GetAsync("http://www.apple.com/");`