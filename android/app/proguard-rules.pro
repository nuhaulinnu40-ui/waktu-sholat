# Add project specific ProGuard rules here.
# You can control the set of applied configuration files using the
# proguardFiles setting in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# Trim down and optimize compiled bytecode globally
-repackageclasses ''
-allowaccessmodification

# Keep Capacitor Web Bridge interfaces and native actions from being removed
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keep class com.getcapacitor.** { *; }

# Guard WebView and hardware acceleration interfaces
-keep public class android.webkit.WebView { public *; }
-keep public class android.webkit.WebSettings { public *; }

# Strip out verbose and debug logs in production to free up CPU cycles on Main Thread
-assumenosideeffects class android.util.Log {
    public static boolean isLoggable(java.lang.String, int);
    public static int v(...);
    public static int d(...);
}

# Preserve lines for readable crashes if necessary but optimize structures
-keepattributes SourceFile,LineNumberTable

