import * as ScreenCapture from "expo-screen-capture";

let listener: any = null;

export function startScreenshotGuard(
  onScreenshot: () => void
) {
  listener = ScreenCapture.addScreenshotListener(() => {
    onScreenshot();
  });
}

export function stopScreenshotGuard() {
  if (listener) {
    listener.remove();
    listener = null;
  }
}