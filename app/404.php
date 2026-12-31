<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<title>404  Can't find it.</title>
<style>
@import "compass/css3";

body {
  background-color: #f2eeed;
  font-family: sans-serif;
  text-align: center;
  margin-top: 40px;
}

h1 {
  color: #848484;
  letter-spacing: .08em;
  font-size: 20px;
}
h2 {
  color: #333232;
  font-weight: normal;
  font-size: 27px;
}
a {
  color: #78c4dc;
}
.tile {
  background: white;
  margin: 0 auto;
  width: 500px;
  padding: 40px;
  box-shadow: 0px 2px 3px #b9b6b5;
}

.cloud-flip {
  font-size: 60px;
  margin: 0 0 40px -30px;
  color: #f36348;
}

.cloud {
  font-size: 90px;
  animation-name: flip;
  animation-duration: 1.4s;
  animation-iteration-count: 1;
  animation-direction: normal;
  animation-timing-function: ease-out;
  animation-fill-mode: forwards;
  animation-delay: .4s;
  transform-origin:80% 50%;
  display: inline-block;
}

@keyframes flip {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(180deg);
  }
}
</style>
</head>
<body>


<link href="//netdna.bootstrapcdn.com/font-awesome/3.2.1/css/font-awesome.css" rel="stylesheet">
<div class='tile'>
  <h1>404</h1>
  <h2>Can't find it.</h2>
  <div class='cloud-flip'>
    <span>(╯°□°）╯</span>
    <span class='cloud'>
      <i class='icon-cloud'></i>
    </span>
  </div>
  <p>
    <a href="index.php">Go back to the Home</a>
  </p>
</div>

</body>
</html>