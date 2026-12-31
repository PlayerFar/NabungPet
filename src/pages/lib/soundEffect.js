/*Sound Click Button*/
const click = new Audio("/sound/transitionSound4.mp3");
/*Sound Saving Success*/
const saveSound = new Audio("/sound/SoftNotificationChime.mp3")
/*Sound Saving FAiled*/
const saveSoundFail = new Audio("/sound/DescendingFailTone.mp3")
/*Sound Transition Page (Footnav)*/
const soundFootnav = new Audio("/sound/transitionSound3.mp3")
/*Sound Transition Page (Setting)*/
const soundSetting = new Audio("/sound/transitionSound5.mp3")

export default function ClickSound() {
  click.currentTime = 0;
  click.play().catch((err) => console.error(err));
}

export function SavingSound() {
    saveSound.currentTime = 0;
    saveSound.play().catch((err) => console.error(err));
}

export function SavingSoundFail() {
    saveSoundFail.currentTime = 0;
    saveSoundFail.play().catch((err) => console.error(err));
}

export function SettingSound() {
    soundSetting.currentTime = 0;
    soundSetting.play().catch((err) => console.error(err));
}

export function FootNavSound() {
    soundFootnav.currentTime = 0;
    soundFootnav.play().catch((err) => console.error(err));
}