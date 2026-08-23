<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\MaterialRequest;
use App\Models\MaterialSubmittal;
use App\Models\Warehouse;
use App\Models\InventoryItem;
use App\Models\ItemCatalog;
use App\Models\Project;
use Illuminate\Support\Facades\DB;

class ProcurementController extends Controller
{
    public function index()
    {
        $requests = MaterialRequest::with(['project', 'warehouse', 'requester', 'approver', 'items'])
            ->latest()
            ->get();

        $submittals = MaterialSubmittal::with(['project', 'submitter'])
            ->latest()
            ->get();

        $warehouses = Warehouse::with(['project', 'keeper'])->withCount('inventoryItems')->get();
        $inventoryItems = InventoryItem::with(['warehouse', 'catalogItem'])->get();
        $catalogItems = ItemCatalog::where('is_active', true)->orderBy('name_ar')->get();
        $projects = Project::orderBy('name')->get(['id', 'name', 'code']);

        return Inertia::render('Procurement/Index', [
            'requests' => $requests,
            'submittals' => $submittals,
            'warehouses' => $warehouses,
            'inventory_items' => $inventoryItems,
            'catalog_items' => $catalogItems,
            'projects' => $projects,
        ]);
    }

    public function storeRequest(Request $request)
    {
        $validated = $request->validate([
            'project_id' => ['required', 'exists:projects,id'],
            'warehouse_id' => ['nullable', 'exists:warehouses,id'],
            'required_date' => ['nullable', 'date'],
            'priority' => ['nullable', 'string'],
            'notes' => ['nullable', 'string'],
            'items' => ['required', 'array', 'min:1'],
        ]);

        DB::transaction(function () use ($validated, $request) {
            $reqNumber = 'MR-' . date('Ymd') . '-' . strtoupper(substr(uniqid(), -4));

            $mr = MaterialRequest::create([
                'request_number' => $reqNumber,
                'project_id' => $validated['project_id'],
                'warehouse_id' => $validated['warehouse_id'] ?? null,
                'requested_by' => $request->user()?->id,
                'request_date' => now()->toDateString(),
                'required_date' => $validated['required_date'] ?? null,
                'priority' => $validated['priority'] ?? 'normal',
                'notes' => $validated['notes'] ?? null,
                'status' => 'pending',
            ]);

            foreach ($validated['items'] as $item) {
                $mr->items()->create([
                    'item_catalog_id' => $item['item_catalog_id'] ?? null,
                    'description' => $item['description'],
                    'unit' => $item['unit'] ?? 'عدد',
                    'requested_quantity' => $item['requested_quantity'] ?? 1,
                    'unit_cost' => $item['unit_cost'] ?? 0,
                ]);
            }
        });

        return redirect()->route('procurement.index')->with('success', 'تم تقديم طلب المواد بنجاح');
    }

    public function storeSubmittal(Request $request)
    {
        $validated = $request->validate([
            'project_id' => ['required', 'exists:projects,id'],
            'item_description' => ['required', 'string'],
            'brand' => ['nullable', 'string'],
            'model' => ['nullable', 'string'],
            'origin' => ['nullable', 'string'],
            'consultant_name' => ['nullable', 'string'],
            'submitted_date' => ['nullable', 'date'],
            'comments' => ['nullable', 'string'],
        ]);

        $submittalNumber = 'SUB-' . date('Ymd') . '-' . strtoupper(substr(uniqid(), -4));

        MaterialSubmittal::create([
            'submittal_number' => $submittalNumber,
            'project_id' => $validated['project_id'],
            'item_description' => $validated['item_description'],
            'brand' => $validated['brand'] ?? null,
            'model' => $validated['model'] ?? null,
            'origin' => $validated['origin'] ?? null,
            'consultant_name' => $validated['consultant_name'] ?? null,
            'submitted_date' => $validated['submitted_date'] ?? now()->toDateString(),
            'comments' => $validated['comments'] ?? null,
            'submitted_by' => $request->user()?->id,
            'status' => 'pending',
        ]);

        return redirect()->route('procurement.index')->with('success', 'تم تسجيل اعتماد المواد بنجاح');
    }
}
