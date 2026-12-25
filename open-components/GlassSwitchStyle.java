package it.orbita.launcher;

final class GlassSwitchStyle {
 static final int OUTLINE=0xff0a1626, HIGHLIGHT=0xfff5faff;
 static final int ON=0xff0c584c, OFF=0xff344156, DISABLED=0xff49566a;
 static final int THUMB=HIGHLIGHT, MARK=OUTLINE;
 static int track(boolean checked,boolean enabled){return !enabled?DISABLED:checked?ON:OFF;}
 static int thumbCenter(boolean checked,boolean rtl){return checked!=rtl?43:15;}
 private GlassSwitchStyle(){}
}
