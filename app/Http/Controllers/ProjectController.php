<?php

namespace App\Http\Controllers;

use App\Image;
use App\Pdf;
use App\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Storage;

class ProjectController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        //
        try {
            $all = Project::all();
            return response()->json($all);
        } catch (Exception $e) {
            return response()->json('資料讀取失敗!' . $e, 403);
        }
    }

    /**
     * Display select option items of BC year.
     *
     * @return \Illuminate\Http\Response
     */
    public function bcYearList()
    {
        try {
            $year = Project::select(DB::raw('YEAR(`created_at`) as year'))
                ->orderBy('year', 'desc')
                ->distinct()
                ->get();
            return response()->json($year);
        } catch (Exception $e) {
            return response()->json('資料讀取失敗!' . $e, 403);
        }
    }

    /**
     * select project by BC year.
     *
     * @return \Illuminate\Http\Response
     */
    public function projectByBcYear($bcYear)
    {
        try {

            $result = Project::where('created_at', 'LIKE', "{$bcYear}%")->get();

            return response()->json($result);

        } catch (Exception $e) {

            return response()->json('資料讀取失敗!' . $e, 403);
        }
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        //
        try {
            $projectId = Project::create($request->all());
            return response()->json(['pro_id' => $projectId->id]);
        } catch (Exception $e) {
            return response()->json('專案新增失敗!' . $e, 403);
        }
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Project  $project
     * @return \Illuminate\Http\Response
     */
    public function show(Project $project, $id)
    {
        //
        try {

            $summary = $project->find($id);
            $pdf = Pdf::where('pro_id', $id)->get();
            $image = Image::where('pro_id', $id)->get();
            $result = array_merge(
                ["summary" => $summary],
                ["pdf" => $pdf],
                ["images" => $image],
                ["id" => $id]
            );
            return response()->json($result);

        } catch (Exception $e) {

            return response()->json('資料讀取失敗!' . $e, 403);
        }
    }

    public function yearList()
    {
        try {
            $year = Project::select('year as text', 'year as value')
                ->orderBy('year', 'desc')
                ->distinct()
                ->get();

            return response()->json($year);
        } catch (Exception $e) {

            return response()->json('資料讀取失敗!' . $e, 403);
        }
    }

    public function teamList($year)
    {
        try {
            $result = Project::select(
                DB::raw('`id`, concat(`year`,"-",left(`teamName`,1)) as name, teamName as value, title')
            )
                ->where('year', '=', $year)
                ->orderBy('id', 'ASC')
                ->get();
            return response()->json($result);
        } catch (Exception $e) {

            return response()->json('資料讀取失敗!' . $e, 403);
        }
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Project  $project
     * @return \Illuminate\Http\Response
     */
    public function edit(Project $project)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Project  $project
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, Project $project)
    {
        //
        try {
            $project = project::findOrFail($request->id);
            $project->update($request->only('year', 'teamName', 'title', 'intro', 'updated_at'));
            return response()->json('updated', 200);
        } catch (Exection $e) {
            return response()->json('更新失敗!' . $e, 403);
        }
    }

    public function upload(Request $request, $id)
    {
        try {

            if ($request->file()) {
                foreach ($request->allFiles() as $file) {
                    $ext = $file->getClientOriginalExtension();
                    $oriFilename = $file->getClientOriginalName();
                    
                    $newFileName = md5($oriFilename) . now()->timestamp . '.' . $ext;
                    $newPath = 'upload/project';
                    $file->move(public_path($newPath), $newFileName);

                    // $file->storePubliclyAs($newPath, $newFileName, ['disk' => 'public']);
                    if ($ext === 'pdf') {

                        Pdf::create([
                            'name' => $newFileName,
                            'path' => $newPath . '/' . $newFileName,
                            'pro_id' => $id,
                        ]);
                    } else {

                        Image::create([
                            'name' => $newFileName,
                            'path' => $newPath . '/' . $newFileName,
                            'pro_id' => $id,
                        ]);
                    }
                }

                return response()->json("uploaded", 200);
            } else {
                return response()->json("noFile", 403);
            }

        } catch (Exception $e) {
            return response()->json($e, 403);
        }
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Project  $project
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        try {
            $project = Project::findOrFail($id);
            $project->delete();

            $path = Pdf::where('pro_id', $id)->value('path');
            Pdf::where('pro_id', $id)->delete();
            Storage::disk('public')->delete($path);

            $imgPath = Image::where('pro_id', $id)->pluck('path');

            foreach ($imgPath as $key => $path) {

                Storage::disk('public')->delete($path);

            }

            Image::where('pro_id', $id)->delete();

            return response()->json('destoryProject', 201);
        } catch (Exception $e) {
            return response()->json($e, 403);
        }
    }

    public function destroyPDF($id)
    {

        // $pdf = Pdf::findOrFail($id);
        try {
            $path = Pdf::where('pro_id', $id)->value('path');
            Pdf::where('pro_id', $id)->delete();
            Storage::disk('public')->delete($path);
            // Storage::delete(public_path($path));

        } catch (Exception $e) {
            return response()->json($e, 403);
        }

        return response()->json('destroyPDF' . public_path($path), 201);
    }

    public function destroyImg($id)
    {

        try {
            $path = Image::where('id', $id)->value('path');
            $image = Image::findOrFail($id);
            $image->delete();
            Storage::disk('public')->delete($path);
            // Storage::delete(public_path($path));
        } catch (Exception $e) {
            return response()->json($e, 403);
        }
        return response()->json('destroyImg' . public_path($path), 201);
    }
}
