<?php
declare(strict_types=1);
$root=realpath(__DIR__.'/public');
$path=rawurldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?: '/');
if(str_contains($path,"\0") || str_contains($path,'\\')){http_response_code(400);exit;}
foreach(explode('/',$path) as $segment){if(str_starts_with($segment,'.')){http_response_code(403);exit;}}
$file=realpath($root.$path);
if($file!==false && ($file===$root || str_starts_with($file,$root.'/'))){
    if(is_file($file))return false;
    if(is_dir($file)&&is_file($file.'/index.php')){
        if(!str_ends_with($path,'/')){$query=parse_url($_SERVER['REQUEST_URI'],PHP_URL_QUERY);header('Location: '.$path.'/'.($query!==null?'?'.$query:''),true,301);exit;}
        require $file.'/index.php';return true;
    }
}
require $root.'/404.php';
