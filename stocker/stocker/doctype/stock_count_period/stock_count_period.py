# Copyright (c) 2026, asithara@htsqatar.com and contributors
# For license information, please see license.txt

from zoneinfo import ZoneInfo

import frappe
from frappe.model.document import Document
from frappe.utils import get_datetime, get_system_timezone, now_datetime


class StockCountPeriod(Document):
	def autoname(self):
		"""ID is the selected date and time as YYYYMMDD/HHMM, e.g. 20261229/1430."""
		self.count_datetime = self.count_datetime or now_datetime()
		self.name = f"{to_user_timezone(self.count_datetime):%Y%m%d/%H%M}"


def to_user_timezone(value):
	"""Datetimes are stored in the system timezone; return the time the user picked."""
	system_timezone = get_system_timezone()
	user_timezone = frappe.db.get_value("User", frappe.session.user, "time_zone") or system_timezone
	return get_datetime(value).replace(tzinfo=ZoneInfo(system_timezone)).astimezone(ZoneInfo(user_timezone))
