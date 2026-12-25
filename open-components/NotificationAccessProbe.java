package it.orbita.launcher;

import android.app.NotificationManager;
import android.content.ComponentName;
import android.content.Context;
import android.os.Build;
import android.provider.Settings;

/** Offline staging read adapter. Not a grant lease. Never reads notification contents. */
final class NotificationAccessProbe {
 enum State { GRANTED, DENIED, UNKNOWN }
 static State read(Context context, Class<?> listener){
  try{
   ComponentName mine=new ComponentName(context,listener);
   if(Build.VERSION.SDK_INT>=27){
    NotificationManager manager=context.getSystemService(NotificationManager.class);
    if(manager==null)return State.UNKNOWN;
    return manager.isNotificationListenerAccessGranted(mine)?State.GRANTED:State.DENIED;
   }
   String enabled=Settings.Secure.getString(context.getContentResolver(),"enabled_notification_listeners");
   if(enabled==null)return State.UNKNOWN;
   if(enabled.isEmpty())return State.DENIED;
   boolean granted=false;
   for(String entry:enabled.split(":",-1)){
    ComponentName component=ComponentName.unflattenFromString(entry);
    if(component==null||component.getPackageName().isEmpty()||component.getClassName().isEmpty())return State.UNKNOWN;
    if(mine.equals(component))granted=true;
   }
   return granted?State.GRANTED:State.DENIED;
  }catch(RuntimeException failure){
   return State.UNKNOWN;
  }
 }
 private NotificationAccessProbe(){}
}
