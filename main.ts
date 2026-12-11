let dado = 0
input.onGesture(Gesture.Shake, function () {
    basic.clearScreen()
    basic.pause(200)
    dado = randint(0, 2)
    if (dado == 0) {
        basic.showIcon(IconNames.Target)
    } else if (dado == 1) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
basic.forever(function () {
	
})
