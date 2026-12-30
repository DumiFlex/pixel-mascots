# Where is the text caret in other programs? Asks only for its rectangle, never for text.
Add-Type -ReferencedAssemblies System.Windows.Forms,System.Drawing,Accessibility @'
using System; using System.Runtime.InteropServices; using System.Text; using System.Diagnostics; using Accessibility;
public static class P {
  [StructLayout(LayoutKind.Sequential)] public struct R { public int l,t,r,b; }
  [StructLayout(LayoutKind.Sequential)] public struct G { public int cb,flags; public IntPtr active,focus,capture,menu,moving,caret; public R rc; }
  [DllImport("user32.dll")] static extern bool GetGUIThreadInfo(uint t, ref G g);
  [DllImport("user32.dll")] static extern int MapWindowPoints(IntPtr a, IntPtr b, ref R r, int n);
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware(); [DllImport("user32.dll")] public static extern bool SetWindowPos(IntPtr h,IntPtr a,int x,int y,int w,int hh,uint f);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int n);
  [DllImport("user32.dll")] public static extern bool MoveWindow(IntPtr h,int x,int y,int w,int hh,bool p);
  [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr h, ref R r);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] static extern int GetClassNameW(IntPtr h, StringBuilder s, int n);
  [DllImport("oleacc.dll")] static extern int AccessibleObjectFromWindow(IntPtr h, uint id, ref Guid g, [MarshalAs(UnmanagedType.Interface)] out object o);
  [DllImport("user32.dll")] public static extern void mouse_event(uint f,int x,int y,uint d,IntPtr e);
  [DllImport("user32.dll")] public static extern bool SetCursorPos(int x,int y);
  static string C(IntPtr h){ var s=new StringBuilder(200); GetClassNameW(h,s,199); return s.ToString(); }
  public static string Look() {
    var g=new G(); g.cb=Marshal.SizeOf(typeof(G)); var w=Stopwatch.StartNew();
    bool ok=GetGUIThreadInfo(0,ref g); var win=new R(); GetWindowRect(GetForegroundWindow(),ref win);
    var a="none"; if(ok && g.caret!=IntPtr.Zero){ var r=g.rc; MapWindowPoints(g.caret,IntPtr.Zero,ref r,2); a=r.l+","+r.t+" "+(r.r-r.l)+"x"+(r.b-r.t)+" blink="+(g.flags&1);} 
    var t1=w.Elapsed.TotalMilliseconds; var b="none";
    try { var id=new Guid("618736e0-3c3d-11cf-810c-00aa00389b71"); object o; int hr=AccessibleObjectFromWindow(g.focus,0xFFFFFFF8,ref id,out o);
      if(hr==0 && o!=null){ int x,y,cw,ch; ((IAccessible)o).accLocation(out x,out y,out cw,out ch,0); b=x+","+y+" "+cw+"x"+ch; } else b="hr="+hr.ToString("x"); } catch(Exception e){ b=e.GetType().Name; }
    return "front="+C(GetForegroundWindow())+" ["+win.l+","+win.t+","+win.r+","+win.b+"] focus="+C(g.focus)+" | A system: "+a+" ("+t1.ToString("0.00")+"ms) | B accessible: "+b+" ("+(w.Elapsed.TotalMilliseconds-t1).ToString("0.00")+"ms)";
  }
}
'@
[void][P]::SetProcessDPIAware()
Add-Type -AssemblyName System.Windows.Forms,System.Drawing
function shot($n){ try{ $b=[Windows.Forms.Screen]::PrimaryScreen.Bounds; $i=New-Object Drawing.Bitmap $b.Width,$b.Height; $g=[Drawing.Graphics]::FromImage($i); $g.CopyFromScreen(0,0,0,0,$i.Size); $s=New-Object Drawing.Bitmap $i,([int]($b.Width*0.6)),([int]($b.Height*0.6)); $m=New-Object IO.MemoryStream; $s.Save($m,[Drawing.Imaging.ImageFormat]::Jpeg); Write-Host "PIC $n $([Convert]::ToBase64String($m.ToArray()))" }catch{ Write-Host "no picture $_" } }
function try-app($name,$file,$arg,$wait,$cx,$cy){
  Write-Host "=== $name"
  try { if($arg){ Start-Process $file -ArgumentList $arg } else { Start-Process $file } } catch { Write-Host "not here: $_"; return }
  Start-Sleep $wait
  $h=[P]::GetForegroundWindow(); [void][P]::ShowWindow($h,9); [void][P]::MoveWindow($h,60,40,850,600,$true); Start-Sleep 1
  if($cx){ [void][P]::SetCursorPos($cx,$cy); [P]::mouse_event(2,0,0,0,[IntPtr]::Zero); [P]::mouse_event(4,0,0,0,[IntPtr]::Zero); Start-Sleep 1 }
  Write-Host ("start   " + [P]::Look())
  [Windows.Forms.SendKeys]::SendWait("hello there"); Start-Sleep -m 700
  Write-Host ("typed   " + [P]::Look())
  [Windows.Forms.SendKeys]::SendWait("{ENTER}{ENTER}abc"); Start-Sleep -m 700
  Write-Host ("2 lines " + [P]::Look())
  [void][P]::MoveWindow($h,160,90,850,600,$true); Start-Sleep -m 700
  Write-Host ("moved   " + [P]::Look())
  shot $name
  Get-Process notepad,msedge,chrome,Code,wordpad,firefox -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
  Start-Sleep 2
}
Get-ComputerInfo OsName,OsBuildNumber | Out-String | Write-Host
Get-AppxPackage *Notepad* | Select Name,Version | Out-String | Write-Host
$page="$env:TEMP\p.html"; '<body style="margin:0"><textarea autofocus style="width:90vw;height:80vh;font:20px sans-serif"></textarea>' | Set-Content $page
$u="file:///"+$page.Replace('\','/')
# a new Windows 11 begins with a page of questions that lies over everything
reg add HKLM\SOFTWARE\Policies\Microsoft\Windows\OOBE /v DisablePrivacyExperience /t REG_DWORD /d 1 /f | Out-Null
Get-Process WWAHost,CloudExperienceHost*,UserOOBEBroker -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep 3
Start-Process explorer.exe "shell:AppsFolder\Microsoft.WindowsNotepad_8wekyb3d8bbwe!App"; Start-Sleep 12
Get-Process WWAHost,CloudExperienceHost*,UserOOBEBroker,SearchHost,StartMenuExperienceHost,msedge -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep 2
$h=(Get-Process notepad | Where-Object MainWindowHandle -ne 0 | Select-Object -First 1).MainWindowHandle
Write-Host "window $h"
[void][P]::ShowWindow($h,9); [void][P]::SetWindowPos($h,[IntPtr](-1),60,40,850,600,0x40); Start-Sleep 1
function click($x,$y){ [void][P]::SetCursorPos($x,$y); [P]::mouse_event(2,0,0,0,[IntPtr]::Zero); [P]::mouse_event(4,0,0,0,[IntPtr]::Zero); Start-Sleep 1 }
click 500 400; click 500 420
Write-Host "=== Notepad 11"
Write-Host ("start   " + [P]::Look())
[Windows.Forms.SendKeys]::SendWait("hello there"); Start-Sleep -m 700
Write-Host ("typed   " + [P]::Look())
[Windows.Forms.SendKeys]::SendWait("{ENTER}{ENTER}abc"); Start-Sleep -m 700
Write-Host ("2 lines " + [P]::Look())
[void][P]::SetWindowPos($h,[IntPtr](-1),160,90,850,600,0x40); Start-Sleep -m 700
Write-Host ("moved   " + [P]::Look())
shot Notepad11
