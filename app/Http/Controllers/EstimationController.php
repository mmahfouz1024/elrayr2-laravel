<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Estimation;
use App\Models\BoqItem;
use App\Models\ItemCatalog;
use App\Models\Project;
use Illuminate\Support\Facades\DB;

class EstimationController extends Controller
{
    public function index()
    {
        $estimations = Estimation::with(['project', 'creator'])
            ->withCount('boqItems')
            ->latest()
            ->get();

        $catalogItems = ItemCatalog::where('is_active', true)->orderBy('name_ar')->get();
        $projects = Project::orderBy('name')->get(['id', 'name', 'code']);

        return Inertia::render('Estimation/Index', [
            'estimations' => $estimations,
            'catalog_items' => $catalogItems,
            'projects' => $projects,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'tender_name' => ['required', 'string', 'max:255'],
            'tender_number' => ['nullable', 'string'],
            'client_name' => ['nullable', 'string'],
            'project_id' => ['nullable', 'exists:projects,id'],
            'submission_date' => ['nullable', 'date'],
            'overhead_percentage' => ['nullable', 'numeric', 'min:0'],
            'profit_percentage' => ['nullable', 'numeric', 'min:0'],
            'notes' => ['nullable', 'string'],
            'items' => ['nullable', 'array'],
        ]);

        DB::transaction(function () use ($validated, $request) {
            $overhead = $validated['overhead_percentage'] ?? 15;
            $profit = $validated['profit_percentage'] ?? 10;

            $estimation = Estimation::create([
                'tender_name' => $validated['tender_name'],
                'tender_number' => $validated['tender_number'] ?? null,
                'client_name' => $validated['client_name'] ?? null,
                'project_id' => $validated['project_id'] ?? null,
                'submission_date' => $validated['submission_date'] ?? null,
                'overhead_percentage' => $overhead,
                'profit_percentage' => $profit,
                'notes' => $validated['notes'] ?? null,
                'created_by' => $request->user()?->id,
            ]);

            $totalMaterial = 0;
            $totalLabor = 0;

            if (!empty($validated['items'])) {
                foreach ($validated['items'] as $index => $item) {
                    $qty = (float) ($item['quantity'] ?? 0);
                    $matCost = (float) ($item['material_unit_cost'] ?? 0);
                    $labCost = (float) ($item['labor_unit_cost'] ?? 0);

                    $totalMaterial += ($qty * $matCost);
                    $totalLabor += ($qty * $labCost);

                    $estimation->boqItems()->create([
                        'item_catalog_id' => $item['item_catalog_id'] ?? null,
                        'description' => $item['description'],
                        'unit' => $item['unit'] ?? 'عدد',
                        'quantity' => $qty,
                        'material_unit_cost' => $matCost,
                        'labor_unit_cost' => $labCost,
                        'section' => $item['section'] ?? null,
                        'order_index' => $index + 1,
                    ]);
                }
            }

            $directCost = $totalMaterial + $totalLabor;
            $totalPrice = $directCost * (1 + ($overhead / 100)) * (1 + ($profit / 100));

            $estimation->update([
                'total_material_cost' => $totalMaterial,
                'total_labor_cost' => $totalLabor,
                'total_price' => $totalPrice,
            ]);
        });

        return redirect()->route('estimation.index')->with('success', 'تم حفظ عرض السعر والمقايسة بنجاح');
    }

    public function show(string $id)
    {
        $estimation = Estimation::with(['project', 'creator', 'boqItems.catalogItem', 'documents'])->findOrFail($id);

        return response()->json($estimation);
    }
}
