<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>雲科資管專題</title>
    <link rel="stylesheet" href="{{ asset('css/app.css') }}">
    <!-- <link href="https://fonts.googleapis.com/css?family=Roboto:100,300,400,500,700,900" rel="stylesheet"> -->
    <link href="https://cdn.jsdelivr.net/npm/@mdi/font@4.x/css/materialdesignicons.min.css" rel="stylesheet">
</head>

<body>
    <div id="app" v-cloak>
        <App></App>
    </div>
    <script src="{{ asset('js/app.js') }}"></script>
    <script> window._locale = "{{ app()->getLocale() }}"; </script>
</body>

</html>
