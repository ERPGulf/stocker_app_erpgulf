// Copyright (c) 2025, asithara@htsqatar.com and contributors
// For license information, please see license.txt

frappe.listview_settings["Stocker Stock Entries"] = Object.assign(
	frappe.listview_settings["Stocker Stock Entries"] || {},
	{
		add_fields: ["difference_status", "difference_qty"],
		get_indicator: stocker_difference_indicator,
	}
);

function stocker_difference_indicator(doc) {
	const diff = flt(doc.difference_qty);
	if (doc.difference_status === "Shortage") {
		return [__("Shortage ({0})", [diff]), "red", "difference_status,=,Shortage"];
	}
	if (doc.difference_status === "Excess") {
		return [__("Excess (+{0})", [diff]), "orange", "difference_status,=,Excess"];
	}
	if (doc.difference_status === "Match") {
		return [__("Match"), "green", "difference_status,=,Match"];
	}
}
