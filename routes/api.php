<?php

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
 */
// 前台
Route::get('project/year/list', 'ProjectController@yearList');
Route::get('project/team/list/{year}', 'ProjectController@teamList');
Route::get('project/{id}', 'ProjectController@show');

// 後台
Route::get('project/list/bcYear', 'ProjectController@bcYearList');
Route::get('project/bcYear/{bcYear}', 'ProjectController@ProjectByBcYear');
Route::post('project', 'ProjectController@store');
Route::get('project/edit/{id}', 'ProjectController@show');
Route::post('project/upload/{id}', 'ProjectController@upload');
Route::delete('project/pdf/{id}', 'ProjectController@destroyPDF');
Route::delete('project/img/{id}', 'ProjectController@destroyImg');
Route::delete('project/{id}', 'ProjectController@destroy');
Route::put('project/{id}', 'ProjectController@update');
Route::patch('project/{id}', 'ProjectController@update');
Route::group([
    'middleware' => ['token.refresh', 'auth.jwt', 'cors'],
], function () {
    Route::get('project', 'ProjectController@index'); //首頁

});

Route::group(['prefix' => 'auth', 'middleware' => 'cors'], function () {
    Route::post('login', 'AuthController@login');
    Route::post('logout', 'AuthController@logout');
    Route::post('refresh', 'AuthController@refresh');
    Route::post('getAuthUser', 'AuthController@getAuthUser');
});
