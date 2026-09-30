'use strict';

/**
 * BIRTHDAY COUNTDOWN TIMER
 *
 * Three states, each one FULLY controls every element (no leftovers from other states):
 * - More than 24 hours: countdown + "There's still some good amount of time till your birthday Gurl, Relax !"
 * - Less than 24 hours (tomorrow): "Your birthday is just around the corner, Aarya. It's coming tomorrow, Okay?"
 * - On her birthday (Oct 1): cake + "Today's Your Birthdayyyy" + the letter
 */

(function () {
  var daysEl = document.getElementById('days');
  var hoursEl = document.getElementById('hours');
  var minutesEl = document.getElementById('minutes');
  var secondsEl = document.getElementById('seconds');
  var countdownEl = document.getElementById('countdown');
  var titleEl = document.getElementById('birthday-title');
  var subtitleEl = document.getElementById('birthday-subtitle');
  var noteEl = document.getElementById('birthday-note');
  var letterEl = document.getElementById('birthday-letter');
  var emojiEl = document.getElementById('birthday-emoji');

  if (!daysEl || !titleEl || !subtitleEl || !countdownEl) return;

  var daysItem = daysEl.closest('.countdown-item');
  var separators = countdownEl.querySelectorAll('.countdown-separator');

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function setNote(text, variant) {
    noteEl.textContent = text;
    noteEl.classList.remove('note-almost', 'note-relax');
    if (variant) noteEl.classList.add(variant);
    noteEl.style.display = 'block';
  }

  function hideNote() {
    noteEl.classList.remove('note-almost', 'note-relax');
    noteEl.textContent = '';
    noteEl.style.display = 'none';
  }

  /**
   * ON HER BIRTHDAY (Oct 1)
   * Only the cake, "Today's Your Birthdayyyy" and the letter. Nothing else.
   */
  function showBirthdayState() {
    hideNote();

    countdownEl.style.display = 'none';

    if (daysItem) daysItem.style.display = '';
    for (var i = 0; i < separators.length; i++) separators[i].style.display = '';

    emojiEl.textContent = '\u{1F382}'; // 🎂
    emojiEl.style.display = 'block';

    titleEl.textContent = "Today's Your Birthdayyyy";
    subtitleEl.textContent = '';

    letterEl.style.display = 'block';
  }

  /**
   * LESS THAN 24 HOURS REMAINING (tomorrow)
   * No emoji. Countdown (hours : minutes : seconds) + the "around the corner" note.
   */
  function showAlmostThereState() {
    emojiEl.style.display = 'none';

    countdownEl.style.display = '';

    if (daysItem) daysItem.style.display = 'none';
    if (separators[0]) separators[0].style.display = 'none';

    titleEl.textContent = 'Almost There!';
    subtitleEl.textContent = 'Your birthday is tomorrow \u2014 can you feel the excitement?';

    setNote('Your birthday is just around the corner, Aarya. It\u2019s coming tomorrow, Okay?', 'note-almost');

    letterEl.style.display = 'none';
  }

  /**
   * MORE THAN 24 HOURS REMAINING
   * Cake + countdown (days : hours : minutes : seconds) + the "relax" note.
   */
  function showRelaxState() {
    emojiEl.textContent = '\u{1F382}'; // 🎂
    emojiEl.style.display = 'block';

    countdownEl.style.display = '';

    if (daysItem) daysItem.style.display = '';
    for (var i = 0; i < separators.length; i++) separators[i].style.display = '';

    titleEl.textContent = 'Birthday Countdown';
    subtitleEl.textContent = 'Counting down the days to October 1st...';

    setNote('There\u2019s still some good amount of time till your birthday Gurl, Relax !', 'note-relax');

    letterEl.style.display = 'none';
  }

  /**
   * UPDATE COUNTDOWN TIMER
   * Date checks run on every tick so the state is always correct.
   */
  function updateCountdown() {
    var now = new Date();

    // === BIRTHDAY MODE (checked fresh every tick) ===
    if (now.getMonth() === 9 && now.getDate() === 1) {
      showBirthdayState();
      return;
    }

    // Birthday target: Oct 1 of this year, or next year if it already passed
    var birthday = new Date(now.getFullYear(), 9, 1, 0, 0, 0);
    if (now >= birthday) {
      birthday = new Date(now.getFullYear() + 1, 9, 1, 0, 0, 0);
    }

    var diff = birthday - now;

    if (diff <= 0) {
      showBirthdayState();
      return;
    }

    // Calculate time units
    var days = Math.floor(diff / (1000 * 60 * 60 * 24));
    var hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((diff % (1000 * 60)) / 1000);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);

    // === LESS THAN 24 HOURS ===
    if (diff < 1000 * 60 * 60 * 24) {
      showAlmostThereState();

    // === MORE THAN 24 HOURS ===
    } else {
      showRelaxState();
    }
  }

  // Initial update
  updateCountdown();

  // Update every second
  setInterval(updateCountdown, 1000);
})();
