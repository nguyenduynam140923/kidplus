$dir1 = "C:\Users\nguyenkimvy\Documents\giaoducsom-android\app\build\intermediates\assets\debug\mergeDebugAssets\data\tapviet"
$dir2 = "C:\Users\nguyenkimvy\Documents\giaoducsom-android\app\build\intermediates\assets\debug\mergeDebugAssets\data\writing\oly"

$files1 = Get-ChildItem -Path $dir1 -File
$files2 = Get-ChildItem -Path $dir2 -File

Write-Output "Tapviet build files count: $($files1.Count)"
Write-Output "Oly build files count: $($files2.Count)"

$names1 = $files1 | Select-Object -ExpandProperty Name
$names2 = $files2 | Select-Object -ExpandProperty Name

$onlyIn1 = Compare-Object $names1 $names2 | Where-Object { $_.SideIndicator -eq '<=' } | Select-Object -ExpandProperty InputObject
$onlyIn2 = Compare-Object $names1 $names2 | Where-Object { $_.SideIndicator -eq '=>' } | Select-Object -ExpandProperty InputObject

Write-Output "Only in tapviet: $($onlyIn1 -join ', ')"
Write-Output "Only in oly: $($onlyIn2 -join ', ')"

# Compare file contents (MD5) for matching files
$commonNames = $names1 | Where-Object { $names2 -contains $_ }
Write-Output "Common files count: $($commonNames.Count)"

$differentFiles = @()
foreach ($name in $commonNames) {
    $f1 = Join-Path $dir1 $name
    $f2 = Join-Path $dir2 $name
    
    $hash1 = (Get-FileHash -Algorithm MD5 -Path $f1).Hash
    $hash2 = (Get-FileHash -Algorithm MD5 -Path $f2).Hash
    
    if ($hash1 -ne $hash2) {
        $differentFiles += [PSCustomObject]@{
            FileName = $name
            Size1 = (Get-Item $f1).Length
            Size2 = (Get-Item $f2).Length
        }
    }
}

Write-Output "Files with different content: $($differentFiles.Count)"
if ($differentFiles.Count -gt 0) {
    $differentFiles | Format-Table | Out-String | Write-Output
}
