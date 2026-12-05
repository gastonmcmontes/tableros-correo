param(
    [string]$excelPath = "$PSScriptRoot\downloaded_maestro.xlsx",
    [string]$outJsonPath = "$PSScriptRoot\live_maestro_summary.json"
)

[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
Add-Type -ReferencedAssemblies "System.Xml","System.IO.Compression","System.IO.Compression.FileSystem" -TypeDefinition @"
using System;
using System.Collections.Generic;
using System.IO;
using System.IO.Compression;
using System.Xml;

public class FastMetricRow {
    public string Producto;
    public string Denominacion;
    public double FechaSerial;
    public double Volumen;
    public double Sla;
    public double Fv;
}

public class FastExpresoRow {
    public string Denominacion;
    public double FechaSerial;
    public double Q;
    public double Sla;
    public double QGest;
    public double Fv;
}

public class FastPasRow {
    public string Region;
    public string Nodo;
    public double FechaSerial;
    public double Envios;
    public double Sla;
    public double Fv;
}

public static class FastMaestroExtractor4 {
    public static List<string> LoadSst(ZipArchive zip) {
        var list = new List<string>(15000);
        var entry = zip.GetEntry("xl/sharedStrings.xml");
        if (entry == null) return list;
        using (var st = entry.Open())
        using (var rd = XmlReader.Create(st)) {
            while (rd.Read()) {
                if (rd.NodeType == XmlNodeType.Element && rd.LocalName == "si") {
                    using (var sub = rd.ReadSubtree()) {
                        string txt = "";
                        while (sub.Read()) {
                            if (sub.NodeType == XmlNodeType.Element && sub.LocalName == "t" && !sub.IsEmptyElement) {
                                if (sub.Read() && (sub.NodeType == XmlNodeType.Text || sub.NodeType == XmlNodeType.Whitespace || sub.NodeType == XmlNodeType.SignificantWhitespace)) {
                                    txt += sub.Value;
                                }
                            }
                        }
                        list.Add(txt);
                    }
                }
            }
        }
        return list;
    }

    public static List<FastMetricRow> ReadAllMetricRows(ZipArchive zip, string sheetPath, List<string> sst) {
        var list = new List<FastMetricRow>(60000);
        var entry = zip.GetEntry(sheetPath);
        if (entry == null) return list;
        using (var st = entry.Open())
        using (var rd = XmlReader.Create(st)) {
            int r = 0;
            while (rd.Read()) {
                if (rd.NodeType == XmlNodeType.Element && rd.LocalName == "row") {
                    r++;
                    if (r < 5) continue;
                    string prod = "", denom = "", fechaStr = "", volStr = "", slaStr = "", fvStr = "";
                    if (!rd.IsEmptyElement) {
                        int rowDepth = rd.Depth;
                        while (rd.Read() && !(rd.NodeType == XmlNodeType.EndElement && rd.LocalName == "row" && rd.Depth == rowDepth)) {
                            if (rd.NodeType == XmlNodeType.Element && rd.LocalName == "c") {
                                string cellRef = rd.GetAttribute("r") ?? "";
                                string col = "";
                                for (int i = 0; i < cellRef.Length; i++) {
                                    if (!char.IsDigit(cellRef[i])) col += cellRef[i];
                                }
                                string t = rd.GetAttribute("t") ?? "";
                                if (!rd.IsEmptyElement) {
                                    int cDepth = rd.Depth;
                                    string val = "";
                                    while (rd.Read() && !(rd.NodeType == XmlNodeType.EndElement && rd.LocalName == "c" && rd.Depth == cDepth)) {
                                        if (rd.NodeType == XmlNodeType.Element && rd.LocalName == "v") {
                                            if (rd.Read() && (rd.NodeType == XmlNodeType.Text || rd.NodeType == XmlNodeType.Whitespace || rd.NodeType == XmlNodeType.SignificantWhitespace)) {
                                                string raw = rd.Value;
                                                int idx;
                                                if (t == "s" && int.TryParse(raw, out idx) && idx >= 0 && idx < sst.Count) {
                                                    val = sst[idx];
                                                } else {
                                                    val = raw;
                                                }
                                            }
                                        }
                                    }
                                    if (col == "A") prod = val;
                                    else if (col == "B") denom = val;
                                    else if (col == "C") fechaStr = val;
                                    else if (col == "D") volStr = val;
                                    else if (col == "E") slaStr = val;
                                    else if (col == "G") fvStr = val;
                                }
                            }
                        }
                    }
                    if (prod.Length > 0 && denom.Length > 0 && fechaStr.Length > 0) {
                        double fSerial = 0, vol = 0, sla = 0, fv = 0;
                        double.TryParse(fechaStr, System.Globalization.NumberStyles.Any, System.Globalization.CultureInfo.InvariantCulture, out fSerial);
                        double.TryParse(volStr, System.Globalization.NumberStyles.Any, System.Globalization.CultureInfo.InvariantCulture, out vol);
                        double.TryParse(slaStr, System.Globalization.NumberStyles.Any, System.Globalization.CultureInfo.InvariantCulture, out sla);
                        double.TryParse(fvStr, System.Globalization.NumberStyles.Any, System.Globalization.CultureInfo.InvariantCulture, out fv);
                        if (fSerial > 40000) {
                            list.Add(new FastMetricRow {
                                Producto = prod,
                                Denominacion = denom,
                                FechaSerial = fSerial,
                                Volumen = vol,
                                Sla = sla,
                                Fv = fv
                            });
                        }
                    }
                }
            }
        }
        return list;
    }

    public static List<FastExpresoRow> ReadAllExpresoRows(ZipArchive zip, string sheetPath, List<string> sst) {
        var list = new List<FastExpresoRow>(30000);
        var entry = zip.GetEntry(sheetPath);
        if (entry == null) return list;
        using (var st = entry.Open())
        using (var rd = XmlReader.Create(st)) {
            int r = 0;
            while (rd.Read()) {
                if (rd.NodeType == XmlNodeType.Element && rd.LocalName == "row") {
                    r++;
                    if (r < 6) continue;
                    string denom = "", fechaStr = "", qStr = "", slaStr = "", qGestStr = "", fvStr = "";
                    if (!rd.IsEmptyElement) {
                        int rowDepth = rd.Depth;
                        while (rd.Read() && !(rd.NodeType == XmlNodeType.EndElement && rd.LocalName == "row" && rd.Depth == rowDepth)) {
                            if (rd.NodeType == XmlNodeType.Element && rd.LocalName == "c") {
                                string cellRef = rd.GetAttribute("r") ?? "";
                                string col = "";
                                for (int i = 0; i < cellRef.Length; i++) {
                                    if (!char.IsDigit(cellRef[i])) col += cellRef[i];
                                }
                                string t = rd.GetAttribute("t") ?? "";
                                if (!rd.IsEmptyElement) {
                                    int cDepth = rd.Depth;
                                    string val = "";
                                    while (rd.Read() && !(rd.NodeType == XmlNodeType.EndElement && rd.LocalName == "c" && rd.Depth == cDepth)) {
                                        if (rd.NodeType == XmlNodeType.Element && rd.LocalName == "v") {
                                            if (rd.Read() && (rd.NodeType == XmlNodeType.Text || rd.NodeType == XmlNodeType.Whitespace || rd.NodeType == XmlNodeType.SignificantWhitespace)) {
                                                string raw = rd.Value;
                                                int idx;
                                                if (t == "s" && int.TryParse(raw, out idx) && idx >= 0 && idx < sst.Count) {
                                                    val = sst[idx];
                                                } else {
                                                    val = raw;
                                                }
                                            }
                                        }
                                    }
                                    if (col == "A") denom = val;
                                    else if (col == "B") fechaStr = val;
                                    else if (col == "C") qStr = val;
                                    else if (col == "D") slaStr = val;
                                    else if (col == "E") qGestStr = val;
                                    else if (col == "F") fvStr = val;
                                }
                            }
                        }
                    }
                    if (denom.Length > 0 && fechaStr.Length > 0) {
                        double fSerial = 0, q = 0, sla = 0, qGest = 0, fv = 0;
                        double.TryParse(fechaStr, System.Globalization.NumberStyles.Any, System.Globalization.CultureInfo.InvariantCulture, out fSerial);
                        double.TryParse(qStr, System.Globalization.NumberStyles.Any, System.Globalization.CultureInfo.InvariantCulture, out q);
                        double.TryParse(slaStr, System.Globalization.NumberStyles.Any, System.Globalization.CultureInfo.InvariantCulture, out sla);
                        double.TryParse(qGestStr, System.Globalization.NumberStyles.Any, System.Globalization.CultureInfo.InvariantCulture, out qGest);
                        double.TryParse(fvStr, System.Globalization.NumberStyles.Any, System.Globalization.CultureInfo.InvariantCulture, out fv);
                        if (fSerial > 40000) {
                            list.Add(new FastExpresoRow {
                                Denominacion = denom,
                                FechaSerial = fSerial,
                                Q = q,
                                Sla = sla,
                                QGest = qGest,
                                Fv = fv
                            });
                        }
                    }
                }
            }
        }
        return list;
    }

    public static List<FastPasRow> ReadAllPasRows(ZipArchive zip, string sheetPath, List<string> sst) {
        var list = new List<FastPasRow>(35000);
        var entry = zip.GetEntry(sheetPath);
        if (entry == null) return list;
        using (var st = entry.Open())
        using (var rd = XmlReader.Create(st)) {
            int r = 0;
            while (rd.Read()) {
                if (rd.NodeType == XmlNodeType.Element && rd.LocalName == "row") {
                    r++;
                    if (r < 9) continue;
                    string reg = "", nodo = "", enviosStr = "", slaStr = "", fvStr = "", fechaStr = "";
                    if (!rd.IsEmptyElement) {
                        int rowDepth = rd.Depth;
                        while (rd.Read() && !(rd.NodeType == XmlNodeType.EndElement && rd.LocalName == "row" && rd.Depth == rowDepth)) {
                            if (rd.NodeType == XmlNodeType.Element && rd.LocalName == "c") {
                                string cellRef = rd.GetAttribute("r") ?? "";
                                string col = "";
                                for (int i = 0; i < cellRef.Length; i++) {
                                    if (!char.IsDigit(cellRef[i])) col += cellRef[i];
                                }
                                string t = rd.GetAttribute("t") ?? "";
                                if (!rd.IsEmptyElement) {
                                    int cDepth = rd.Depth;
                                    string val = "";
                                    while (rd.Read() && !(rd.NodeType == XmlNodeType.EndElement && rd.LocalName == "c" && rd.Depth == cDepth)) {
                                        if (rd.NodeType == XmlNodeType.Element && rd.LocalName == "v") {
                                            if (rd.Read() && (rd.NodeType == XmlNodeType.Text || rd.NodeType == XmlNodeType.Whitespace || rd.NodeType == XmlNodeType.SignificantWhitespace)) {
                                                string raw = rd.Value;
                                                int idx;
                                                if (t == "s" && int.TryParse(raw, out idx) && idx >= 0 && idx < sst.Count) {
                                                    val = sst[idx];
                                                } else {
                                                    val = raw;
                                                }
                                            }
                                        }
                                    }
                                    if (col == "C") reg = val;
                                    else if (col == "D") nodo = val;
                                    else if (col == "E") enviosStr = val;
                                    else if (col == "F") slaStr = val;
                                    else if (col == "L") fvStr = val;
                                    else if (col == "M") fechaStr = val;
                                }
                            }
                        }
                    }
                    if (reg.Length > 0 && fechaStr.Length > 0) {
                        double fSerial = 0, env = 0, sla = 0, fv = 0;
                        double.TryParse(fechaStr, System.Globalization.NumberStyles.Any, System.Globalization.CultureInfo.InvariantCulture, out fSerial);
                        double.TryParse(enviosStr, System.Globalization.NumberStyles.Any, System.Globalization.CultureInfo.InvariantCulture, out env);
                        double.TryParse(slaStr, System.Globalization.NumberStyles.Any, System.Globalization.CultureInfo.InvariantCulture, out sla);
                        double.TryParse(fvStr, System.Globalization.NumberStyles.Any, System.Globalization.CultureInfo.InvariantCulture, out fv);
                        if (fSerial > 40000) {
                            list.Add(new FastPasRow {
                                Region = reg,
                                Nodo = nodo,
                                FechaSerial = fSerial,
                                Envios = env,
                                Sla = sla,
                                Fv = fv
                            });
                        }
                    }
                }
            }
        }
        return list;
    }

    public static List<Dictionary<string, string>> ReadSimpleCols(ZipArchive zip, string sheetPath, List<string> sst, int minRow) {
        var res = new List<Dictionary<string, string>>();
        var entry = zip.GetEntry(sheetPath);
        if (entry == null) return res;
        using (var st = entry.Open())
        using (var rd = XmlReader.Create(st)) {
            while (rd.Read()) {
                if (rd.NodeType == XmlNodeType.Element && rd.LocalName == "row") {
                    int rNum = 0;
                    int.TryParse(rd.GetAttribute("r") ?? "0", out rNum);
                    if (rNum < minRow) continue;
                    var row = new Dictionary<string, string>();
                    if (!rd.IsEmptyElement) {
                        int d = rd.Depth;
                        while (rd.Read() && !(rd.NodeType == XmlNodeType.EndElement && rd.LocalName == "row" && rd.Depth == d)) {
                            if (rd.NodeType == XmlNodeType.Element && rd.LocalName == "c") {
                                string cRef = rd.GetAttribute("r") ?? "";
                                string col = "";
                                for (int i = 0; i < cRef.Length; i++) if (!char.IsDigit(cRef[i])) col += cRef[i];
                                string t = rd.GetAttribute("t") ?? "";
                                string val = "";
                                if (!rd.IsEmptyElement) {
                                    int cd = rd.Depth;
                                    while (rd.Read() && !(rd.NodeType == XmlNodeType.EndElement && rd.LocalName == "c" && rd.Depth == cd)) {
                                        if (rd.NodeType == XmlNodeType.Element && (rd.LocalName == "v" || rd.LocalName == "t")) {
                                            if (rd.Read() && (rd.NodeType == XmlNodeType.Text || rd.NodeType == XmlNodeType.Whitespace || rd.NodeType == XmlNodeType.SignificantWhitespace)) {
                                                string raw = rd.Value;
                                                int idx;
                                                if (t == "s" && int.TryParse(raw, out idx) && idx >= 0 && idx < sst.Count) val = sst[idx].Trim();
                                                else val = raw.Trim();
                                            }
                                        }
                                    }
                                }
                                if (val.Length > 0) row[col] = val;
                            }
                        }
                    }
                    if (row.Count > 0) res.Add(row);
                }
            }
        }
        return res;
    }
}
"@

if (-not (Test-Path $excelPath)) {
    Write-Error "No se encontró $excelPath"
    exit 1
}

$zip = [System.IO.Compression.ZipFile]::OpenRead($excelPath)
$sst = [FastMaestroExtractor4]::LoadSst($zip)

# Resolución dinámica de hojas por nombre (a prueba de reordenamientos del Maestro de Matías)
$sheetsXml = [xml](New-Object IO.StreamReader($zip.GetEntry('xl/workbook.xml').Open())).ReadToEnd()
$relsXml = [xml](New-Object IO.StreamReader($zip.GetEntry('xl/_rels/workbook.xml.rels').Open())).ReadToEnd()
$mapRel = @{}
foreach ($r in $relsXml.Relationships.Relationship) {
    $mapRel[$r.Id] = "xl/" + $r.Target.Replace("\", "/")
}
$sheetAcumPath = "xl/worksheets/sheet10.xml"
$sheetDiaPath = "xl/worksheets/sheet11.xml"
$sheetExpAcumPath = "xl/worksheets/sheet8.xml"
$sheetExpDiaPath = "xl/worksheets/sheet9.xml"
$sheetPasPath = "xl/worksheets/sheet16.xml"
$sheetLtPath = "xl/worksheets/sheet5.xml"
$sheetVolIngPath = "xl/worksheets/sheet7.xml"

foreach ($s in $sheetsXml.workbook.sheets.sheet) {
    if ($s.name -eq "SLA FV Acumulado") { $sheetAcumPath = $mapRel[$s.id] }
    elseif ($s.name -eq "SLA FV Diario") { $sheetDiaPath = $mapRel[$s.id] }
    elseif ($s.name -eq "expreso_acum") { $sheetExpAcumPath = $mapRel[$s.id] }
    elseif ($s.name -eq "expreso_diario") { $sheetExpDiaPath = $mapRel[$s.id] }
    elseif ($s.name -eq "pas_sla_fv") { $sheetPasPath = $mapRel[$s.id] }
    elseif ($s.name -eq "Lead_Time_acumulado") { $sheetLtPath = $mapRel[$s.id] }
    elseif ($s.name -eq "Volumen_Ingresos") { $sheetVolIngPath = $mapRel[$s.id] }
}

Write-Host "   -> Hojas detectadas dinámicamente:"
Write-Host "      * SLA FV Acumulado: $sheetAcumPath"
Write-Host "      * SLA FV Diario:    $sheetDiaPath"
Write-Host "      * Expreso Acum:     $sheetExpAcumPath"
Write-Host "      * Expreso Diario:   $sheetExpDiaPath"
Write-Host "      * PAS SLA FV:       $sheetPasPath"
Write-Host "      * Lead Time Acum:   $sheetLtPath"
Write-Host "      * Volumen Ingresos: $sheetVolIngPath"

# 1. Paq.AR & Clásico - Acumulado Mes
$acumAll = [FastMaestroExtractor4]::ReadAllMetricRows($zip, $sheetAcumPath, $sst)
$maxAcumDate = ($acumAll | Measure-Object -Property FechaSerial -Maximum).Maximum
$acumLatest = $acumAll | Where-Object { $_.FechaSerial -eq $maxAcumDate }

# 2. Paq.AR & Clásico - Diario Dia
$diaAll = [FastMaestroExtractor4]::ReadAllMetricRows($zip, $sheetDiaPath, $sst)
$maxDiaDate = ($diaAll | Measure-Object -Property FechaSerial -Maximum).Maximum
$diaLatest = $diaAll | Where-Object { $_.FechaSerial -eq $maxDiaDate }

# 3. Expreso - Acumulado Mes
$expAcumAll = [FastMaestroExtractor4]::ReadAllExpresoRows($zip, $sheetExpAcumPath, $sst)
$maxExpAcumDate = ($expAcumAll | Measure-Object -Property FechaSerial -Maximum).Maximum
$expAcumLatest = $expAcumAll | Where-Object { $_.FechaSerial -eq $maxExpAcumDate }

# 4. Expreso - Diario Dia
$expDiaAll = [FastMaestroExtractor4]::ReadAllExpresoRows($zip, $sheetExpDiaPath, $sst)
$maxExpDiaDate = ($expDiaAll | Measure-Object -Property FechaSerial -Maximum).Maximum
$expDiaLatest = $expDiaAll | Where-Object { $_.FechaSerial -eq $maxExpDiaDate }

# 5. PAS (Cartas)
$pasAll = [FastMaestroExtractor4]::ReadAllPasRows($zip, $sheetPasPath, $sst)
$pasDia = $pasAll | Where-Object { $_.FechaSerial -eq $maxDiaDate }
$pasMes = $pasAll | Where-Object { $_.FechaSerial -ge $maxAcumDate }

# 5B. Lead Time Clásico & Expreso + Volumen Impuesto
$ltRawRows = [FastMaestroExtractor4]::ReadSimpleCols($zip, $sheetLtPath, $sst, 16)
$volRawRows = [FastMaestroExtractor4]::ReadSimpleCols($zip, $sheetVolIngPath, $sst, 8)

$zip.Dispose()

function Build-SummaryObj($rows, $expRows, $pasRows) {
    $map = @{
        "PBA"          = "PBA / La Pampa";
        "NACIONAL"     = "NACIONAL";
        "METRO"        = "METROPOLITANA";
        "CENTRO_NEA"   = "Centro - NEA";
        "CUYO_NOA"     = "Cuyo - NOA";
        "SUR"          = "SUR";
    }
    
    $out = [ordered]@{}
    foreach ($k in $map.Keys) {
        $regName = $map[$k]
        $paq = $rows | Where-Object { $_.Producto -eq 'PAQ.AR' -and $_.Denominacion -eq $regName } | Select-Object -First 1
        $cla = $rows | Where-Object { $_.Producto -eq 'Clásico' -and $_.Denominacion -eq $regName } | Select-Object -First 1
        $exp = $expRows | Where-Object { $_.Denominacion -eq $regName } | Select-Object -First 1
        
        $pItems = if ($k -eq "NACIONAL") { $pasRows } else { $pasRows | Where-Object { $_.Region -eq $regName } }
        $totCartas = if ($pItems) { ($pItems | Measure-Object -Property Envios -Sum).Sum } else { 0 }
        $totPaq = if ($paq) { [int]$paq.Volumen } else { 0 }
        $totExp = if ($exp) { [int]$exp.Q } else { 0 }
        
        # PAS SLA y FV ponderados si existen
        $pasSla = 0; $pasFv = 0
        if ($pItems -and $totCartas -gt 0) {
            $sumEnv = 0.0; $sumSla = 0.0; $sumFv = 0.0
            foreach ($it in $pItems) {
                if ($it.Envios -gt 0) {
                    $sumEnv += $it.Envios
                    $sumSla += ($it.Sla * $it.Envios)
                    $sumFv  += ($it.Fv * $it.Envios)
                }
            }
            if ($sumEnv -gt 0) {
                $pasSla = [math]::Round(($sumSla / $sumEnv) * 100, 2)
                $pasFv  = [math]::Round(($sumFv / $sumEnv) * 100, 2)
            } else {
                $pasSla = [math]::Round(($pItems | Measure-Object -Property Sla -Average).Average * 100, 2)
                $pasFv  = [math]::Round(($pItems | Measure-Object -Property Fv -Average).Average * 100, 2)
            }
        }
        
        $out[$k] = [ordered]@{
            total_piezas = [int]($totPaq + $totCartas); # Total = Paquetes + Cartas
            paquetes     = $totPaq;                    # Paq.AR (incluye Expreso)
            cartas       = [int]$totCartas;            # PAS (Cartas)
            expreso      = $totExp;                    # Expreso
            sla_paqar    = if ($paq) { [math]::Round($paq.Sla * 100, 2) } else { 0 };
            fv_paqar     = if ($paq) { [math]::Round($paq.Fv * 100, 2) } else { 0 };
            sla_clasico  = if ($cla) { [math]::Round($cla.Sla * 100, 2) } else { 0 };
            sla_expreso  = if ($exp) { [math]::Round($exp.Sla * 100, 2) } else { 0 };
            fv_expreso   = if ($exp) { [math]::Round($exp.Fv * 100, 2) } else { 0 };
            sla_pas      = $pasSla;
            fv_pas       = $pasFv;
        }
    }
    return $out
}

function Build-NodeMetrics($paqRows, $expRows, $pasRows, $nodeMap = $null) {
    if (-not $nodeMap) {
        $nodeMap = @{
            "BHI" = "BAHIA BLANCA"; "LPG" = "LA PLATA"; "MDQ" = "MAR DEL PLATA"; "MER" = "MERCEDES";
            "PER" = "PERGAMINO"; "RSA" = "SANTA ROSA"; "DP2" = "CENTRO PAQUETERIA CABA SUR";
            "DP3" = "CENTRO PAQUETERIA LOMAS"; "DP4" = "CENTRO PAQUETERIA MORON"; "DP5" = "CENTRO PAQUETERIA QUILMES";
            "DP6" = "PAQUETERIA VICENTE LOPEZ"; "COR" = "CORDOBA"; "CNQ" = "CORRIENTES"; "PRA" = "PARANA";
            "PSS" = "POSADAS"; "RES" = "RESISTENCIA"; "RCU" = "RIO CUARTO"; "ROS" = "ROSARIO"; "SFN" = "SANTA FE";
            "VMR" = "VILLA MARIA"; "CTC" = "CATAMARCA"; "JUJ" = "JUJUY"; "IRJ" = "LA RIOJA"; "MDZ" = "MENDOZA";
            "SLA" = "SALTA"; "UAQ" = "SAN JUAN"; "LUQ" = "SAN LUIS"; "TUC" = "SAN MIGUEL DE TUCUMAN";
            "SDE" = "SANTIAGO DEL ESTERO"; "BRC" = "BARILOCHE"; "CRD" = "COMODORO RIVADAVIA"; "NQN" = "NEUQUEN";
            "RGL" = "RIO GALLEGOS"; "REL" = "TRELEW"; "USH" = "USHUAIA";
        }
    }
    $out = [ordered]@{}
    foreach ($code in $nodeMap.Keys) {
        $denom = $nodeMap[$code]
        $paq = $paqRows | Where-Object { $_.Producto -eq 'PAQ.AR' -and $_.Denominacion -eq $denom } | Select-Object -First 1
        $cla = $paqRows | Where-Object { $_.Producto -eq 'Clásico' -and $_.Denominacion -eq $denom } | Select-Object -First 1
        $exp = $expRows | Where-Object { $_.Denominacion -eq $denom } | Select-Object -First 1
        
        $pItems = $pasRows | Where-Object { $_.Nodo -eq $denom }
        $totCartas = if ($pItems) { ($pItems | Measure-Object -Property Envios -Sum).Sum } else { 0 }
        $totPaq = if ($paq) { [int]$paq.Volumen } else { 0 }
        $totExp = if ($exp) { [int]$exp.Q } else { 0 }
        
        $pasSla = 0; $pasFv = 0
        if ($pItems -and $totCartas -gt 0) {
            $sumEnv = 0.0; $sumSla = 0.0; $sumFv = 0.0
            foreach ($it in $pItems) {
                if ($it.Envios -gt 0) {
                    $sumEnv += $it.Envios
                    $sumSla += ($it.Sla * $it.Envios)
                    $sumFv  += ($it.Fv * $it.Envios)
                }
            }
            if ($sumEnv -gt 0) {
                $pasSla = [math]::Round(($sumSla / $sumEnv) * 100, 2)
                $pasFv  = [math]::Round(($sumFv / $sumEnv) * 100, 2)
            } else {
                $pasSla = [math]::Round(($pItems | Measure-Object -Property Sla -Average).Average * 100, 2)
                $pasFv  = [math]::Round(($pItems | Measure-Object -Property Fv -Average).Average * 100, 2)
            }
        }
        
        $out[$code] = [ordered]@{
            total_piezas = [int]($totPaq + $totCartas);
            paquetes     = $totPaq;
            cartas       = [int]$totCartas;
            expreso      = $totExp;
            sla_paqar    = if ($paq) { [math]::Round($paq.Sla * 100, 2) } else { 0 };
            fv_paqar     = if ($paq) { [math]::Round($paq.Fv * 100, 2) } else { 0 };
            sla_clasico  = if ($cla) { [math]::Round($cla.Sla * 100, 2) } else { 0 };
            sla_expreso  = if ($exp) { [math]::Round($exp.Sla * 100, 2) } else { 0 };
            fv_expreso   = if ($exp) { [math]::Round($exp.Fv * 100, 2) } else { 0 };
            sla_pas      = $pasSla;
            fv_pas       = $pasFv;
        }
    }
    return $out
}

$sumMes = Build-SummaryObj $acumLatest $expAcumLatest $pasMes
$sumDia = Build-SummaryObj $diaLatest $expDiaLatest $pasDia
$nodesMes = Build-NodeMetrics $acumLatest $expAcumLatest $pasMes
$nodesDia = Build-NodeMetrics $diaLatest $expDiaLatest $pasDia

# 6. Generación de series diarias de los últimos 10 días operativos (para Regiones y Nodos)
$last10Serials = $diaAll | Select-Object -ExpandProperty FechaSerial -Unique | Sort-Object -Descending | Select-Object -First 10 | Sort-Object
$monthsEs = @{ 1="Ene"; 2="Feb"; 3="Mar"; 4="Abr"; 5="May"; 6="Jun"; 7="Jul"; 8="Ago"; 9="Sep"; 10="Oct"; 11="Nov"; 12="Dic" }

$diaLookup = @{}
foreach ($r in $diaAll) {
    $diaLookup["$($r.Denominacion)_$($r.FechaSerial)_$($r.Producto)"] = $r
}
$expLookup = @{}
foreach ($r in $expDiaAll) {
    $expLookup["$($r.Denominacion)_$($r.FechaSerial)"] = $r
}
$pasRegLookup = @{}
$pasNodoLookup = @{}
$pasFechaLookup = @{}
foreach ($r in $pasAll) {
    $kReg = "$($r.Region)_$($r.FechaSerial)"
    if (-not $pasRegLookup.ContainsKey($kReg)) { $pasRegLookup[$kReg] = [System.Collections.Generic.List[object]]::new() }
    $pasRegLookup[$kReg].Add($r)

    $kNodo = "$($r.Nodo)_$($r.FechaSerial)"
    if (-not $pasNodoLookup.ContainsKey($kNodo)) { $pasNodoLookup[$kNodo] = [System.Collections.Generic.List[object]]::new() }
    $pasNodoLookup[$kNodo].Add($r)

    $kFecha = "$($r.FechaSerial)"
    if (-not $pasFechaLookup.ContainsKey($kFecha)) { $pasFechaLookup[$kFecha] = [System.Collections.Generic.List[object]]::new() }
    $pasFechaLookup[$kFecha].Add($r)
}

$regionMap10 = @{
    "NACIONAL"     = "NACIONAL";
    "METRO"        = "METROPOLITANA";
    "METROPOLITANA"= "METROPOLITANA";
    "PBA"          = "PBA / La Pampa";
    "CENTRO_NEA"   = "Centro - NEA";
    "CUYO_NOA"     = "Cuyo - NOA";
    "SUR"          = "SUR";
}

$nodeCodeToDenomAll = @{
    "BHI" = "BAHIA BLANCA"; "LPG" = "LA PLATA"; "MDQ" = "MAR DEL PLATA"; "MER" = "MERCEDES";
    "PER" = "PERGAMINO"; "RSA" = "SANTA ROSA"; "DP2" = "CENTRO PAQUETERIA CABA SUR";
    "DP3" = "CENTRO PAQUETERIA LOMAS"; "DP4" = "CENTRO PAQUETERIA MORON"; "DP5" = "CENTRO PAQUETERIA QUILMES";
    "DP6" = "PAQUETERIA VICENTE LOPEZ"; "COR" = "CORDOBA"; "CNQ" = "CORRIENTES"; "PRA" = "PARANA";
    "PSS" = "POSADAS"; "RES" = "RESISTENCIA"; "RCU" = "RIO CUARTO"; "ROS" = "ROSARIO"; "SFN" = "SANTA FE";
    "VMR" = "VILLA MARIA"; "CTC" = "CATAMARCA"; "JUJ" = "JUJUY"; "IRJ" = "LA RIOJA"; "MDZ" = "MENDOZA";
    "SLA" = "SALTA"; "UAQ" = "SAN JUAN"; "LUQ" = "SAN LUIS"; "TUC" = "SAN MIGUEL DE TUCUMAN";
    "SDE" = "SANTIAGO DEL ESTERO"; "BRC" = "BARILOCHE"; "CRD" = "COMODORO RIVADAVIA"; "NQN" = "NEUQUEN";
    "RGL" = "RIO GALLEGOS"; "REL" = "TRELEW"; "USH" = "USHUAIA";
}

$dailySeriesRegions = [ordered]@{}
foreach ($regKey in $regionMap10.Keys) {
    $denom = $regionMap10[$regKey]
    $slaPaqArr = @(); $fvPaqArr = @(); $slaPasArr = @(); $fvPasArr = @(); $slaExpArr = @(); $fvExpArr = @()

    foreach ($s in $last10Serials) {
        $dt = [DateTime]::FromOADate($s)
        $dateLabel = "$($dt.Day) $($monthsEs[$dt.Month])"

        $p = $diaLookup["${denom}_${s}_PAQ.AR"]
        $paqSla = if ($p) { [math]::Round($p.Sla * 100, 2) } else { $null }
        $paqFv  = if ($p) { [math]::Round($p.Fv * 100, 2) } else { $null }
        $paqVol = if ($p) { [int]$p.Volumen } else { 0 }

        $pPas = if ($regKey -eq "NACIONAL") {
            if ($pasFechaLookup.ContainsKey("$s")) { $pasFechaLookup["$s"] } else { $null }
        } else {
            if ($pasRegLookup.ContainsKey("${denom}_${s}")) { $pasRegLookup["${denom}_${s}"] } else { $null }
        }
        $pasVol = 0; $pasSla = $null; $pasFv = $null
        if ($pPas) {
            $sumEnv = 0.0; $sumSla = 0.0; $sumFv = 0.0
            foreach ($it in $pPas) {
                if ($it.Envios -gt 0) {
                    $sumEnv += $it.Envios
                    $sumSla += ($it.Sla * $it.Envios)
                    $sumFv  += ($it.Fv * $it.Envios)
                }
            }
            $pasVol = [int]$sumEnv
            if ($sumEnv -gt 0) {
                $pasSla = [math]::Round(($sumSla / $sumEnv) * 100, 2)
                $pasFv  = [math]::Round(($sumFv / $sumEnv) * 100, 2)
            } else {
                $pasSla = [math]::Round(($pPas | Measure-Object -Property Sla -Average).Average * 100, 2)
                $pasFv  = [math]::Round(($pPas | Measure-Object -Property Fv -Average).Average * 100, 2)
            }
        }

        $exp = $expLookup["${denom}_${s}"]
        $expSla = if ($exp) { [math]::Round($exp.Sla * 100, 2) } else { $null }
        $expFv  = if ($exp) { [math]::Round($exp.Fv * 100, 2) } else { $null }
        $expVol = if ($exp) { [int]$exp.Q } else { 0 }

        $slaPaqArr += ,@($dateLabel, $paqSla, $paqVol)
        $fvPaqArr  += ,@($dateLabel, $paqFv, $paqVol)
        $slaPasArr += ,@($dateLabel, $pasSla, $pasVol)
        $fvPasArr  += ,@($dateLabel, $pasFv, $pasVol)
        $slaExpArr += ,@($dateLabel, $expSla, $expVol)
        $fvExpArr  += ,@($dateLabel, $expFv, $expVol)
    }

    $dailySeriesRegions[$regKey] = [ordered]@{
        sla_paqar   = $slaPaqArr; fv_paqar    = $fvPaqArr;
        sla_pas     = $slaPasArr; fv_pas      = $fvPasArr;
        sla_expreso = $slaExpArr; fv_expreso  = $fvExpArr;
    }
}

$dailySeriesNodes = [ordered]@{}
foreach ($code in $nodeCodeToDenomAll.Keys) {
    $denom = $nodeCodeToDenomAll[$code]
    $slaPaqArr = @(); $fvPaqArr = @(); $slaPasArr = @(); $fvPasArr = @(); $slaExpArr = @(); $fvExpArr = @()

    foreach ($s in $last10Serials) {
        $dt = [DateTime]::FromOADate($s)
        $dateLabel = "$($dt.Day) $($monthsEs[$dt.Month])"
        $isoDate = $dt.ToString("yyyy-MM-dd")

        $p = $diaLookup["${denom}_${s}_PAQ.AR"]
        $paqSla = if ($p) { [math]::Round($p.Sla * 100, 2) } else { $null }
        $paqFv  = if ($p) { [math]::Round($p.Fv * 100, 2) } else { $null }
        $paqVol = if ($p) { [int]$p.Volumen } else { 0 }

        $pPas = $pasNodoLookup["${denom}_${s}"]
        $pasVol = 0; $pasSla = $null; $pasFv = $null
        if ($pPas) {
            foreach ($it in $pPas) { $pasVol += $it.Envios }
            if ($pasVol -gt 0) {
                $sumSla = 0; $sumFv = 0
                foreach ($it in $pPas) { $sumSla += $it.Sla; $sumFv += $it.Fv }
                $pasSla = [math]::Round(($sumSla / $pPas.Count) * 100, 2)
                $pasFv  = [math]::Round(($sumFv / $pPas.Count) * 100, 2)
            }
        }

        $exp = $expLookup["${denom}_${s}"]
        $expSla = if ($exp) { [math]::Round($exp.Sla * 100, 2) } else { $null }
        $expFv  = if ($exp) { [math]::Round($exp.Fv * 100, 2) } else { $null }
        $expVol = if ($exp) { [int]$exp.Q } else { 0 }

        $slaPaqArr += [ordered]@{ dateLabel = $dateLabel; isoDate = $isoDate; value = $paqSla; target = 95.0; volume = $paqVol }
        $fvPaqArr  += [ordered]@{ dateLabel = $dateLabel; isoDate = $isoDate; value = $paqFv;  target = 90.0; volume = $paqVol }
        $slaPasArr += [ordered]@{ dateLabel = $dateLabel; isoDate = $isoDate; value = $pasSla; target = 95.0; volume = $pasVol }
        $fvPasArr  += [ordered]@{ dateLabel = $dateLabel; isoDate = $isoDate; value = $pasFv;  target = 90.0; volume = $pasVol }
        $slaExpArr += [ordered]@{ dateLabel = $dateLabel; isoDate = $isoDate; value = $expSla; target = 95.0; volume = $expVol }
        $fvExpArr  += [ordered]@{ dateLabel = $dateLabel; isoDate = $isoDate; value = $expFv;  target = 90.0; volume = $expVol }
    }

    $dailySeriesNodes[$code] = [ordered]@{
        sla_paqar   = $slaPaqArr; fv_paqar    = $fvPaqArr;
        sla_pas     = $slaPasArr; fv_pas      = $fvPasArr;
        sla_expreso = $slaExpArr; fv_expreso  = $fvExpArr;
    }
}

# 7. Consolidación Lead Time (Clásico y Expreso) y Volumen Impuesto (Total País)
$ltRegMap = @{ "Nacional"="NACIONAL"; "METROPOLITANA"="METROPOLITANA"; "PBA / La Pampa"="PBA"; "Centro - NEA"="CENTRO_NEA"; "Cuyo - NOA"="CUYO_NOA"; "SUR"="SUR" }
$ltParsed = @()
foreach ($r in $ltRawRows) {
    if ($r.ContainsKey("A") -and $r.ContainsKey("B") -and $r.ContainsKey("C") -and $r.ContainsKey("D") -and $r.ContainsKey("E")) {
        $prod = $r["A"]; $imp = $r["C"]; $dest = $r["D"]
        if (($prod -eq "Clásico" -or $prod -eq "Expreso") -and ($imp -eq "Nacional") -and $ltRegMap.ContainsKey($dest)) {
            $serial = [double]::Parse($r["B"], [System.Globalization.CultureInfo]::InvariantCulture)
            $val = [math]::Round([double]::Parse($r["E"], [System.Globalization.CultureInfo]::InvariantCulture), 2)
            $dt = [DateTime]::FromOADate($serial)
            $ltParsed += [PSCustomObject]@{
                Prod = if ($prod -eq "Clásico") { "clasico" } else { "expreso" }
                Reg = $ltRegMap[$dest]
                Serial = $serial
                ShortLabel = "$($monthsEs[$dt.Month])"
                Val = $val
            }
        }
    }
}
$ltOut = [ordered]@{}
foreach ($rk in @("NACIONAL","METROPOLITANA","PBA","CENTRO_NEA","CUYO_NOA","SUR")) {
    $ltOut[$rk] = [ordered]@{}
    foreach ($pk in @("clasico", "expreso")) {
        $items = $ltParsed | Where-Object { $_.Reg -eq $rk -and $_.Prod -eq $pk } | Sort-Object Serial
        $ser = @(); foreach ($it in $items) { $ser += ,@($it.ShortLabel, $it.Val) }
        $latest = if ($items) { ($items | Select-Object -Last 1).Val } else { $null }
        $prev = if ($items -and $items.Count -ge 2) { ($items | Select-Object -Skip ($items.Count - 2) -First 1).Val } else { $latest }
        $delta = if ($latest -ne $null -and $prev -ne $null) { [math]::Round($latest - $prev, 2) } else { 0 }
        $ltOut[$rk][$pk] = [ordered]@{ latest = $latest; prev = $prev; delta = $delta; series = $ser }
    }
}

$volByMonth = @{}; $volByMonthDay = @{}; $maxVolMonthSerial = 0; $maxVolYear = 2026
foreach ($r in $volRawRows) {
    if ($r.ContainsKey("B")) {
        $sTmp = 0.0
        if ([double]::TryParse($r["B"], [System.Globalization.NumberStyles]::Any, [System.Globalization.CultureInfo]::InvariantCulture, [ref]$sTmp) -and $sTmp -gt 40000) {
            $yr = ([DateTime]::FromOADate($sTmp)).Year
            if ($yr -gt $maxVolYear) { $maxVolYear = $yr }
        }
    }
}
foreach ($r in $volRawRows) {
    if ($r.ContainsKey("A") -and $r.ContainsKey("B") -and $r.ContainsKey("D")) {
        $serial = 0.0; $qty = 0.0
        if ([double]::TryParse($r["B"], [System.Globalization.NumberStyles]::Any, [System.Globalization.CultureInfo]::InvariantCulture, [ref]$serial) -and
            [double]::TryParse($r["D"], [System.Globalization.NumberStyles]::Any, [System.Globalization.CultureInfo]::InvariantCulture, [ref]$qty)) {
            $dt = [DateTime]::FromOADate($serial)
            if ($dt.Year -eq $maxVolYear) {
                if ($serial -gt $maxVolMonthSerial) { $maxVolMonthSerial = $serial }
                if (-not $volByMonth.ContainsKey($serial)) { $volByMonth[$serial] = [PSCustomObject]@{ serial=$serial; total=0.0; clasico=0.0; expreso=0.0; nd=0.0 } }
                $volByMonth[$serial].total += $qty
                if ($r["A"] -eq "Clásico") { $volByMonth[$serial].clasico += $qty }
                elseif ($r["A"] -eq "Expreso") { $volByMonth[$serial].expreso += $qty }
                else { $volByMonth[$serial].nd += $qty }
                if ($r.ContainsKey("C")) {
                    $dayOpD = 0.0
                    if ([double]::TryParse($r["C"], [System.Globalization.NumberStyles]::Any, [System.Globalization.CultureInfo]::InvariantCulture, [ref]$dayOpD)) {
                        $dayOp = [int]$dayOpD
                        $kmd = "${serial}_${dayOp}"
                        if (-not $volByMonthDay.ContainsKey($kmd)) { $volByMonthDay[$kmd] = [PSCustomObject]@{ serial=$serial; dayOp=$dayOp; total=0.0; clasico=0.0; expreso=0.0; nd=0.0 } }
                        $volByMonthDay[$kmd].total += $qty
                        if ($r["A"] -eq "Clásico") { $volByMonthDay[$kmd].clasico += $qty }
                        elseif ($r["A"] -eq "Expreso") { $volByMonthDay[$kmd].expreso += $qty }
                        else { $volByMonthDay[$kmd].nd += $qty }
                    }
                }
            }
        }
    }
}
$sortedMonths = $volByMonth.Values | Sort-Object serial
$volMesSeries = @(); foreach ($m in $sortedMonths) { $dt = [DateTime]::FromOADate($m.serial); $volMesSeries += ,@($monthsEs[$dt.Month], [int][math]::Round($m.total)) }
$latestMesObj = $sortedMonths | Select-Object -Last 1
$prevMesObj = if ($sortedMonths.Count -ge 2) { $sortedMonths | Select-Object -Skip ($sortedMonths.Count - 2) -First 1 } else { $latestMesObj }
$mesDeltaPct = if ($prevMesObj -and $prevMesObj.total -gt 0) { [math]::Round((($latestMesObj.total - $prevMesObj.total) / $prevMesObj.total) * 100, 1) } else { 0 }

$allVolDaysSorted = $volByMonthDay.Values | Sort-Object serial, dayOp
$volDiaSeries = @(); foreach ($d in ($allVolDaysSorted | Select-Object -Last 10)) { $volDiaSeries += ,@("Día $($d.dayOp)", [int][math]::Round($d.total)) }
$latestDayObj = $allVolDaysSorted | Select-Object -Last 1
$prevDayObj = if ($allVolDaysSorted.Count -ge 2) { $allVolDaysSorted | Select-Object -Skip ($allVolDaysSorted.Count - 2) -First 1 } else { $latestDayObj }
$diaDeltaPct = if ($prevDayObj -and $prevDayObj.total -gt 0) { [math]::Round((($latestDayObj.total - $prevDayObj.total) / $prevDayObj.total) * 100, 1) } else { 0 }

$volImpOut = if ($latestMesObj -and $latestDayObj) {
    [ordered]@{
        mes_total = [int][math]::Round($latestMesObj.total); mes_prev = [int][math]::Round($prevMesObj.total); mes_delta_pct = $mesDeltaPct;
        mes_clasico = [int][math]::Round($latestMesObj.clasico); mes_expreso = [int][math]::Round($latestMesObj.expreso); mes_nd = [int][math]::Round($latestMesObj.nd);
        mes_series = $volMesSeries;
        dia_op_nro = $latestDayObj.dayOp; dia_total = [int][math]::Round($latestDayObj.total); dia_prev = [int][math]::Round($prevDayObj.total); dia_delta_pct = $diaDeltaPct;
        dia_clasico = [int][math]::Round($latestDayObj.clasico); dia_expreso = [int][math]::Round($latestDayObj.expreso); dia_nd = [int][math]::Round($latestDayObj.nd);
        dia_series = $volDiaSeries;
    }
} else { $null }

$payload = [ordered]@{
    maxAcumDateSerial    = $maxAcumDate;
    maxAcumDateIso       = [DateTime]::FromOADate($maxAcumDate).ToString("yyyy-MM-dd");
    maxDiaDateSerial     = $maxDiaDate;
    maxDiaDateIso        = [DateTime]::FromOADate($maxDiaDate).ToString("yyyy-MM-dd");
    mes                  = $sumMes;
    dia                  = $sumDia;
    nodes_mes            = $nodesMes;
    nodes_dia            = $nodesDia;
    daily_series_regions = $dailySeriesRegions;
    daily_series_nodes   = $dailySeriesNodes;
    lead_time            = $ltOut;
    volumen_impuesto     = $volImpOut;
}

$json = $payload | ConvertTo-Json -Depth 6
[System.IO.File]::WriteAllText($outJsonPath, $json, (New-Object System.Text.UTF8Encoding($false)))

Write-Host "[OK] Metricas consolidadas con premisas oficiales guardadas exitosamente en $outJsonPath"
