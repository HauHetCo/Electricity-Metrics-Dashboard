<?php
$GZipEncodingEnable = true;
function GZipAccepts()
{
$accept = str_replace(" ","",strtolower($_SERVER["HTTP_ACCEPT_ENCODING"]));
$accept = explode(",",$accept);
return in_array("gzip",$accept);
}
function MinifyHTML($HtmlOutput)
{
// τα script, textarea και pre μένουν όπως είναι (οι αλλαγές γραμμής μετράνε)
$parts = preg_split('#(<script\b.*?</script>|<textarea\b.*?</textarea>|<pre\b.*?</pre>)#is', $HtmlOutput, -1, PREG_SPLIT_DELIM_CAPTURE);
if ($parts === false) return $HtmlOutput;
foreach ($parts as $i => $part) {
if ($i % 2 === 0) $parts[$i] = preg_replace("/\s+/"," ",$part);
}
return implode("", $parts);
}
function CompressPage($HtmlOutput)
{
global $GZipEncodingEnable;
$HtmlOutput = MinifyHTML($HtmlOutput);
if(!GZipAccepts() || headers_sent() || !$GZipEncodingEnable) return $HtmlOutput;
header("Content-Encoding: gzip");
return gzencode($HtmlOutput);
}
ob_start("CompressPage");
?>