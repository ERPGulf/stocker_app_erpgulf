// Copyright (c) 2025, asithara@htsqatar.com and contributors
// For license information, please see license.txt

frappe.ui.form.on("Stocker Stock Entries", {
	setup(frm) {
		// Only offer active periods
		frm.set_query("period", () => ({ filters: { is_active: 1 } }));
	},

	refresh(frm) {
		// Show Shortage / Excess / Match tag in the form header
		if (frm.is_new() || !frm.doc.difference_status) return;

		const diff = flt(frm.doc.difference_qty);
		const tags = {
			Shortage: [__("Shortage ({0})", [diff]), "red"],
			Excess: [__("Excess (+{0})", [diff]), "orange"],
			Match: [__("Match"), "green"],
		};
		const tag = tags[frm.doc.difference_status];
		if (tag) frm.page.set_indicator(tag[0], tag[1]);
	},
});
