import {
  waitForEvenAppBridge,
  TextContainerProperty,
  TextContainerUpgrade,
  CreateStartUpPageContainer,
  OsEventTypeList,
} from '@evenrealities/even_hub_sdk'

// Wait for the bridge to be ready before doing anything else.
// In the simulator this resolves immediately; on hardware it waits
// for the WebView to initialize the SDK bridge.
const bridge = await waitForEvenAppBridge()

// Build a single text container that fills the visible canvas (576×288).
const mainText = new TextContainerProperty({
  xPosition: 0,
  yPosition: 0,
  width: 576,
  height: 288,
  borderWidth: 0,
  borderColor: 5,
  paddingLength: 4,
  containerID: 1,
  containerName: 'main',
  content: 'Hello from G2!\n\nTap to count: 0\nDouble-tap to exit',
  isEventCapture: 1,           // ← receive click events on this container
})

// Render the page. `result` is 0 on success.
const result = await bridge.createStartUpPageContainer(
  new CreateStartUpPageContainer({
    containerTotalNum: 1,
    textObject: [mainText],
  }),
)

if (result !== 0) {
  console.error('createStartUpPageContainer failed:', result)
  // 1 = invalid params, 2 = oversize, 3 = out of memory
}

let count = 0

bridge.onEvenHubEvent((event) => {

  const { sysEvent } = event
  // The host can omit eventType for a single tap because CLICK_EVENT is 0.
  const sysType = sysEvent ? sysEvent.eventType ?? OsEventTypeList.CLICK_EVENT : null

  if (sysType === OsEventTypeList.DOUBLE_CLICK_EVENT) {
    // Mode 1 shows the system exit-confirmation dialog required on the root page.
    bridge.shutDownPageContainer(1)
    return
  }

  if (sysType === OsEventTypeList.CLICK_EVENT) {
    count += 1
    bridge.textContainerUpgrade(new TextContainerUpgrade({
      containerID: 1,
      containerName: 'main',
      content: `Hello from G2!\n\nTap to count: ${count}\nDouble-tap to exit`,
    }))
  }
})
