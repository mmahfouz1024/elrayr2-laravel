<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Approval;
use App\Models\MaterialRequest;
use App\Models\Expense;
use App\Models\SubcontractorIpc;

class ApprovalController extends Controller
{
    public function approve(Request $request, string $id)
    {
        $approval = Approval::findOrFail($id);

        $approval->update([
            'status' => 'approved',
            'approved_by' => $request->user()?->id,
            'approved_at' => now(),
        ]);

        // Sync with underlying module if applicable
        if ($approval->module === 'procurement' && $approval->reference_id) {
            MaterialRequest::where('id', $approval->reference_id)->update(['status' => 'approved', 'approved_by' => $request->user()?->id]);
        } elseif ($approval->module === 'finance' && $approval->reference_id) {
            Expense::where('id', $approval->reference_id)->update(['status' => 'approved', 'approved_by' => $request->user()?->id]);
        } elseif ($approval->module === 'subcontractor' && $approval->reference_id) {
            SubcontractorIpc::where('id', $approval->reference_id)->update(['status' => 'approved', 'approved_by' => $request->user()?->id]);
        }

        return back()->with('success', 'تم اعتماد الطلب بنجاح');
    }

    public function reject(Request $request, string $id)
    {
        $validated = $request->validate([
            'rejection_reason' => ['required', 'string'],
        ]);

        $approval = Approval::findOrFail($id);

        $approval->update([
            'status' => 'rejected',
            'approved_by' => $request->user()?->id,
            'approved_at' => now(),
            'rejection_reason' => $validated['rejection_reason'],
        ]);

        return back()->with('info', 'تم رفض الطلب وتسجيل سبب الرفض');
    }
}
