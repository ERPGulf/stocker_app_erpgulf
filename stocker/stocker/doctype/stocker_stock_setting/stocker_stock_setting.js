// Copyright (c) 2025, asithara@htsqatar.com and contributors
// For license information, please see license.txt

frappe.ui.form.on("Stocker Stock Setting", {
	setup(frm) {
		// Only offer active periods
		frm.set_query("default_period", () => ({ filters: { is_active: 1 } }));
	},
});
