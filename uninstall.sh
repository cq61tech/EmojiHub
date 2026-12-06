#!/system/bin/sh
pm enable com.google.android.gms/com.google.android.gms.fonts.provider.FontsProvider >/dev/null 2>&1
pm enable com.google.android.gms/com.google.android.gms.fonts.update.UpdateSchedulerService >/dev/null 2>&1
rm -rf /data/adb/emojihub
