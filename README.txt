SCENE COACH (formerly Emotional Vocabulary) - the installable app (v4)
======================================================================
© 2026 Gary Jacobs. All rights reserved.

WHAT THIS IS
A web app that installs on iPhone and Android like any other app, with an icon
on the home screen, and works with no signal. It has three doors. EMOTIONAL
VOCABULARY holds Words (1,010 words in the seven-family arrangement, 930
of them in the thirteen-family arrangement, and "Against the clock," a
60-second naming drill), Situations (four exercises of
fifteen rounds each) and Ladders (65 ladders of eight to ten words to put in
order from least to most intense, our placing shown after; finished ladders
are saved on the phone and can be copied to send in). DIALOGUE RULES holds
twelve rules in three groups. The SPOKEN COACH calls out coaching during a
scene, in a recorded voice. A Help sheet carries the instructions inside the
app, and a class code from Gary opens it. No app store. No developer account.
No annual fee.

NEW IN v4.17 (27 and 28 Dec 2026) - Emotions, a new type of coaching
  v4.17 is the seventeenth build of v4.16 with one new type of coaching, and
  nothing else. The Coach can now call out an emotion. "Emotions" is a box
  on the Coach's second screen, after Body states. It is not checked at
  first. When it is checked, the box opens and says: "The Coach will call
  out an emotion for you to feel and justify. The emotion is caused by what
  your partner said or did." The student then chooses what the Coach calls
  out: an entire sentence ("Your partner makes you feel furious.") or just
  the emotion ("Furious."). The sentence is the choice at first. The choice
  is saved on the phone with the Coach's other settings.
  The 35 emotions are Gary's: fear, anxious, scared, horrified; anger,
  annoyed, offended, furious; sadness, disappointed, tearful, heartbroken;
  disgust, condescending, repulsed, appalled; embarrassment, apologetic,
  guilty, humiliated; joy, amused, playful, delighted, excited, radiant,
  exhilarated, ecstatic; love, grateful, protective, devoted, smitten,
  adoring, infatuated. All 35 come before any comes again, also when the
  student changes from the sentence to the word.
  This is an exception that Gary made to his own rule that the Coach never
  tells an actor which feeling to play: the exercise trains emotional range
  and the body's memory of an emotion. Help says: "With Emotions, the
  feeling is between the two characters, and you can ignore any emotion the
  Coach calls out, for any reason."
  The voice: seventy new recordings in the same voice, a sentence and a word
  for each emotion. They stand at the end of voice-aoede.bin, which is now
  12,659,616 bytes and holds 604 recordings, of which 602 are used. Every
  earlier recording is where it was. A phone that updates downloads the file
  once (12.7 MB). Where the web does not give it within 45 seconds, the app
  updates all the same, and the Coach speaks in the phone's own voice until
  the file has arrived: use Test the voice until the recorded voice is
  heard.
  The Coach now has eight types of coaching: 275 actions, 94 objects, 98
  discoveries, 27 body states, 35 emotions, 24 speech restrictions, the one
  line that heightens and the eleven rules, 565 lines in all.
  The second build of v4.17 (28 Dec 2026). The first build, of the evening
  before, was never uploaded. On its scene screen a word that was wider than
  its box was broken in the middle (finding 200): on phones of every width
  "embarrassment", with its last letter alone on the next line; on narrow
  phones, or with larger text, also "condescending", "disappointed" and some
  lines that v4.16 already had. Now the letters of such a line are made
  smaller until its longest word fits. What the Coach says did not change.
  Nothing else in the app changed. The access check is letter for letter
  that of the seventeenth build of v4.16.
  Not corrected, by Gary's decision of 27 December 2026: what the audit of
  the seventeenth build found. As Claude reads the findings, none can be met
  by one student with one copy of the app on one phone in ordinary use, and
  none lets anyone go on using the app after a class has ended. They need a
  phone that misbehaves, or two open windows, and the harm is a moment: 162
  and 193 (two windows), 187 in part and 194, 196 and 197 (a phone that
  reports its sounds wrongly or refuses to be silenced), and 195 (a tone
  that fails gives no notice). 199 is about old notes in the code. Every
  correction can bring a new fault, so all of them stay as they are. 198 was
  about the tests and is done (see below). What the paragraphs on v4.16 call
  "left for v4.17" is not in v4.17 either; it waits for a later version.
  The checks: test_v417.js (the new type, its screen, its recordings);
  test_v417_types.js (each type alone and mixed brings only the lines of the
  types that are checked, 198); test_v417_fit.js (no word of any line is
  broken on the scene screen, 200); gates/audit_v417.py (nothing changed but
  what the list of changes, gates/apply_v417.py, names);
  gates/coach_model.js draws the types of each scene and has three more
  rules (TYPES, FORM, SHARE), and six more spoiled copies must fail by them,
  35 in all.
  How to upload this build over the live sixteenth build of v4.16: four
  files. The voice file CHANGED in v4.17 and goes up first; then index.html
  and README.txt; and sw.js last. Before anything, compare the files to be
  uploaded with the audited build, file by file, by whole checksum; read the
  checksums of the live page, of the live sw.js, of the live voice file and
  of the live access.json; and have the sixteenth build's files to hand (the
  build to go back to, with its own voice-aoede.bin). Upload
  voice-aoede.bin and check it by checksum on the site. Until the rest is
  up, a phone that opens the sixteenth build for the first time is given
  the new voice file, refuses it because it is not its own, and speaks in
  its own voice; a phone that has the app already keeps the recording it
  holds. So go on the same hour. Upload index.html and README.txt
  next. From a browser tab outside the app (the
  site's root), check by checksum the page at the app's address and at
  index.html, the README, and the voice file at voice-aoede.bin and at
  voice-aoede.bin? followed by the first twelve characters of its checksum;
  check that access.json and sw.js are unchanged. Read the page at both
  addresses at least twice, at least 20 seconds apart, and write down when
  GitHub said that index.html was uploaded, and for each reading the
  date and time in UTC (as 2026-12-24T18:19:58Z) and the whole checksum of
  each reading. If any reading differs, do not go on: wait, read again, and
  find out why. GitHub's servers keep a copy of each file for 600 seconds,
  and a "?..." on the address does not get past that copy (read on the site
  on 25 Dec 2026). So make one more reading of both addresses at least ten
  minutes after the upload. Only when every reading gave the new page, and
  that last one too, upload sw.js,
  check its checksum, and check the page, the README, the voice file and
  access.json once more. Then try an installed copy updating from the
  sixteenth build, without deleting the app or clearing what it has saved.
  If the upload has to be undone, the sixteenth build goes back the same
  way: its voice file first, then page and README, worker last, with the
  same checks. The settings that v4.17 saved do no harm there: v4.16 passes
  over the type Emotions (where it was the only one checked, the student
  checks another type).
  access.json is never part of an upload.
  Do not go back further than the sixteenth build once students hold codes.
  The sixth build, which was live before it, does not know the kept access
  file (emo-seen) and has none of the corrections to the access check made
  since: a phone whose code had ended could open again there. It also does
  not read a class code after "#" in a link. Do not hand out links of the
  earlier form (with "?c="): a browser sends that form to the server.
  The date you enter: the app gives one day of grace. "Through 10
  January" closes at midnight at the end of 11 January, by the phone's
  own calendar. For a class whose last day of use is the 10th, enter
  the 9th.
  New codes: after you upload an access file with new codes, wait ten
  minutes before you send the codes. Until then GitHub's servers can
  still give out the earlier file, and a student's new code would be
  refused ("That class code did not open the app.").
  The access file: keep the exact file you last uploaded in one place, and
  make the next one from it, with one copy of the class-codes page open.
  Never upload different contents under a number that has been used: a
  correction gets a higher number too. Do not give a class code that has
  ended to another class: a file that lists it again opens the app again
  for everyone who had it.
  When a class ends: make the next access file WITHOUT that class's code
  (the class-codes page; a higher serial, never a lower one and never
  the same one with other contents) and upload it, and do not only let
  the date pass. Then read the file back from the site, outside the app,
  and check its serial and its entries. For up to ten minutes after an
  upload, GitHub's servers can still give out the earlier file, to you
  and to a phone (read on the site on 25 Dec 2026: they keep a copy for
  600 seconds, and a "?..." on the address does not get past it); so
  wait ten minutes and read it again. A phone that reads a file
  without its code is closed, whatever its clock says. Where the phone
  has a signal, the date is judged by the later of its own clock and the
  website's time. A phone with no signal goes by its own clock and its
  stored date, and learns nothing new until it next reads the file: a
  phone kept in Airplane Mode with its date set back keeps access by the
  date. The check runs in the page, which is public and not encrypted:
  it stops ordinary use after a class, not a student with technical
  skill. If the app is ever put back to an earlier build, leave the
  latest access file in place.

NEW IN v4.16 (23 to 27 Dec 2026) - the changes after sixteen audits
  Gary had ChatGPT audit v4.15 before any upload (29 findings), and then
  audit the second, third, fourth, fifth, sixth, seventh, eighth, ninth,
  tenth, eleventh, twelfth, thirteenth, fourteenth, fifteenth and
  sixteenth builds of v4.16 (the first build was replaced before any
  audit). The third build went live on 23 December 2026 for Gary's own
  iPhone trial; the fourth and the fifth were never uploaded; the sixth
  went live on 24 December 2026 for his second trial, which it passed; the
  seventh, the eighth, the ninth, the tenth, the eleventh, the twelfth,
  the thirteenth, the fourteenth and the fifteenth were audited and never
  uploaded. The sixteenth corrected six faults of the Coach that a trial on
  one phone would not show, because they are rare; it went live on 27
  December 2026 for his third trial, which it passed. The seventeenth
  corrected what the audit of the sixteenth wanted corrected; it was
  audited on 27 December, and v4.17 is built on it. Gary's rulings of the
  evening of 24 December set what
  matters most: a student must not have access after the class ends, and
  the Coach must work. He then asked for a way of working that would stop
  the audits from finding fault after fault in the access check; since
  the eleventh build the access check is written to six rules, and a script tries
  those rules on made-up sequences of events (see below). v4.15 was never
  deployed; v4.16 takes its place. Each change is Gary's ruling of 23 or 24
  December or, where he left it to Claude, the audit finding it follows.
  Lines that left (30). Actions: "call 911"; "whip your head around and face
  the opposite direction"; "hold your breath"; "step into their space until
  they have to react"; "stand toe to toe with them"; "walk three paces
  backward"; "get higher than them"; "close your eyes"; "lean against the
  nearest thing"; "nod at them until they nod back". The breath and voice
  lines, because at home Gary is not there to watch for strain: shout,
  scream, shriek, wail, hold a single note, gasp, pant, wheeze, gag, retch,
  cough, copy their breathing, yodel, and the speech restriction "whisper"
  ("cheer" stays). Objects: "a bottle of pills" and "matches or a lighter".
  Discoveries, which are always about the place and not the actor: "you find
  a mark on your own skin" and "you remember why you are here". Body state:
  "your back has gone".
  One line changed: "take something to make them feel better" is now "bring
  them something to make them feel better" (a new recording).
  The Coach now has 275 actions in the same eleven groups, 94 objects, 98
  discoveries (48 specific, 50 general), 27 body states and 24 speech
  restrictions (518), and with the one line that heightens and the eleven
  rules, 530 lines (17 speech restrictions and 523 lines before the twelfth
  build; see there). voice-aoede.bin has 534 recordings (11.3 MB), of which
  532 are used.
  The Coach's first screen has two more paragraphs: "Every object is
  imaginary. Mime it, and use nothing real." and "Your safety is paramount.
  Keep your playing space clear and every real exit open. Do not follow any
  coaching you believe may be unsafe for you or your partner."
  Twelve places that are inside but are not buildings are marked so, and a
  discovery that needs a building is no longer said there: the back of an
  ambulance, the inside of a tank, the back of an armored truck, the mess
  tent at a scout jamboree, an apartment elevator, a submarine mess, and, on
  Gary's ruling that a ship or a trailer is not a building, a houseboat
  galley, a cruise ship buffet line, the hangar deck of an aircraft carrier,
  the engine room of a ship museum, the captain's cabin of a pirate ship and
  the makeup trailer on a movie set.
  Faults put right, each with a test that failed before and passes now:
  - at a location, a discovery could come back after only one other of its
    sort; the line said last from a deck is now never the next one from it;
  - the silent sound that keeps the volume buttons on the voice is started
    again, if the phone stopped it, on Resume, after the tone and before
    the repeat; if the phone refuses it, the scene screen says once: "To
    adjust the Coach's volume, press the volume buttons while the Coach is
    speaking.";
  - Test the voice no longer speaks after you leave the Coach, go Back, or
    hide the app;
  - the voice file is checked by its contents and not only its size (since
    the sixth build a recording is used only when its whole checksum was
    worked out and is right); a good stored copy is used before the web is
    asked, and when the web sends a wrong one;
  - after a wrong file, or a download not complete in two minutes, the app
    waits ten minutes before asking again, so a phone does not download a
    wrong file over and over; with "Show it only" the setup screens ask
    for nothing;
  - a tone that never ends no longer holds the coaching back (4 seconds),
    and a recorded line that never starts is said in the phone's own voice;
  - stopping a line in the phone's own voice no longer shows "This phone did
    not speak."
  The fourth build (24 Dec 2026), after the third audit:
  - a recording already on the phone is used before the web is asked, and
    the ten-minute wait after a wrong or slow download no longer keeps the
    app from using it;
  - an open copy of this version cannot remove another version's
    recording (since the fifth build the page takes nothing out of the
    phone's store at all; see below);
  - a download that breaks off partway now starts the ten-minute wait too,
    and is not started again at the second address; a request that gets no
    reply at all starts no wait;
  - installing the update no longer waits without limit for the recording
    (45 seconds); where the new recording did not arrive, the update
    carries over a good recording that the version before it held;
  - a recorded line that starts and then stalls, and a line in the phone's
    own voice that never reports its end, no longer hold the coaching
    back: each is taken as over after a set time, and the second saying
    still follows;
  - the sentence about the volume buttons is no longer shown in a later
    scene, or with the voice turned off;
  - Ladders, "One below, one above": a word is asked only when its family
    has a word below it and a word above it (17 words left the exercise);
  - Situations, "One detail changes": a choice that is no longer offered
    after the change is no longer kept;
  - a second open window no longer overwrites a newer access record;
  - saved settings that are damaged no longer stop the app from opening.
  The fifth build (24 Dec 2026), after the audit of the fourth build:
  - the update code (sw.js) now knows the recording by its size and its
    checksum. It stores a recording only if it passes that check, and it
    never puts a wrong recording in the place of a good one. An update
    that cannot get the new recording, or is sent a wrong one, carries a
    good recording over from the version before it, and removes the
    earlier version's store only when a good recording is safe in the new
    one. The page itself takes nothing out of the phone's store;
  - when a recorded line fails after it has begun, the phone's own voice
    takes it over and the line is handed on once, not twice;
  - with two windows open, a window that takes up the other window's
    valid access record no longer asks for a code, also with no signal;
  - a saved ranking counts only if it holds exactly its ladder's words,
    each once; a damaged one no longer breaks Copy;
  - Gary's rulings of 24 December: on ladder 40 "averse" takes the place
    of "wary of", which had no card in Words; "A campground washhouse"
    and "A toll booth" are buildings, inside; "A tent revival" is inside
    and not a building. 235 of the 640 places are not buildings (237
    before) and 207 are outside (210 before).
  The sixth build (24 Dec 2026), after the audit of the fifth build:
  - an update that cannot read an earlier recording keeps it (it was
    taken for no recording, and deleted with its store);
  - no recording is stored, replaced, removed or used on the strength of
    its size alone: its whole checksum must be worked out and be right,
    in the update code and in the page; until then the Coach uses the
    phone's own voice;
  - a store that cannot be opened no longer stops a request that the web
    can answer, and a marker that cannot be written no longer stops an
    update;
  - a good recording is found under any address of the voice file;
  - a player error that arrives after a line was already handed on no
    longer has the line said again;
  - the agreement belongs to the code it was given under: a new code
    accepted in another window, or an old agreement left behind by a save
    that failed, no longer opens the app without the agreement;
  - when the phone cannot save a code or an agreement, the app says so
    (Gary's two sentences); the agreement then takes a second tap.
  The seventh build (24 Dec 2026), after the audit of the sixth build and
  Gary's iPhone trial of the sixth build:
  - two windows with a class code whose date has passed no longer keep
    each other checking access: such a record is saved as ended at once,
    and a window that is told the store changed takes the record up
    without checking the access file;
  - an agreement counts only if it was saved with its code (Gary's
    choice, 24 December). An agreement saved by a build before the sixth
    names no code and is not carried over: such a phone is asked to agree
    once, and for no code;
  - a code that the phone could not save holds for the visit (since the
    fourteenth build: not while the phone refuses the read of its newest
    access file; see there), and the
    sentence about an agreement that could not be saved is shown again
    for each new code;
  - a download of the recording that fails after a new version has taken
    over no longer starts the ten-minute wait;
  - showing a finished ladder writes nothing, and a read of the saved
    rankings that fails erases none of them;
  - an error that the phone's voice reports after a line has ended puts
    up no message;
  - each saved setting of the Coach is taken only if the app offers it;
  - the update code: a list of stores that cannot be read no longer stops
    an update, and a recording that a store lists and then does not
    return is kept;
  - four small items: a screen lock that the phone grants after Stop is
    given back; no call is promised when the scene will end first; tied
    answers in "How might they respond?" are listed in the round's
    order; there is one field for copying by hand, with the latest text;
  - Gary's private class-codes page takes three codes (it took two).
  The eighth build (24 Dec 2026), after the audit of the seventh build
  and Gary's rulings of that afternoon:
  - "Start again" on a finished ladder removes nothing: the saved order
    stays until the new order is finished (Gary's ruling). The question
    is asked whenever the ladder on the screen is finished, also when
    the phone cannot read what it saved;
  - a finished order that the phone could not save is tried again every
    five seconds for as long as it is on the screen;
  - Copy, when the saved ladders cannot be read, copies nothing and says
    "This phone could not read your ladders; tap Copy again." (Gary's
    sentence). The field for copying by hand holds the latest text only,
    and goes when the list of ladders is shown again;
  - the link that is handed out carries the class code after "#" (Gary's
    ruling); a browser does not send that part of an address to a
    server. A link of the earlier form, with "?c=", still works, and the
    update code stores a page without the query of its address;
  - a window that has learned from a newer access file that access has
    ended is not reopened by an older answer that another window saves;
  - an agreement is stored only where the phone holds the code it was
    given under; an agreement held for the visit stays good when a newer
    record for the same code arrives; a message about a record goes when
    another window's record takes its place;
  - Stop, then Start, while the phone is still deciding on the screen
    lock: if it then refuses, the new scene asks once more;
  - a text size that the phone cannot save is used for the visit;
  - with no signal, a good recording in an earlier store is an answer;
  - the naming drill and Help said "In one study, adults named twelve
    or thirteen emotions in a minute on average" (the study is Hegefeld
    and others, Emotion, 2023), where "Most people can name ten to
    fifteen" stood before. The ninth build takes the sentence out
    again (see below);
  - two places became buildings, inside (Gary's rulings): a guard post
    at a base gate and a car wash bay. 233 of the 640 places are not
    buildings, and 205 are outside;
  - Gary's private class-codes page loads a later live file that was
    made somewhere else, so that a new file cannot leave out an entry;
  - the checks: the wording check reads every string of the scripts and
    style sheets, the words in attributes and every field of the
    exercises; the check after an upload names the live build as the one
    to go back to, takes the README's checksum, and requires two timed
    readings between the two uploads; every test result carries the
    checksum of the page it was run on.
  The ninth build (24 Dec 2026), after the audit of the eighth build and
  Gary's ruling of that evening:
  - the naming drill and Help no longer mention a study (Gary: "Don't
    mention the study. Just provide the instructions to identify 20
    emotions in a minute."). The drill says "Try for twenty; the words
    are in your head, they just need cues." Help says "with twenty as
    the target" and nothing after it about a study;
  - a window that took a class code up from an older access file takes
    up a later notice that the code has ended, and checks the newest
    file at once when it has read a newer file itself;
  - an answer from an older access file is not written over a saved
    "access has ended": not at a routine check when the phone refused
    the read of what it had saved, and not at a link for the same code.
    A window that knows better puts its newer decision back;
  - a newer record for the same code leaves the warning "This phone
    could not save your agreement" as it is, so the next tap goes in;
  - the app's own second try at saving a finished ladder writes only
    while the ladder is on the screen, and never over a ranking that
    another window saved in the meantime;
  - a finished ladder that was opened while the phone could not be read
    looks unfinished; at the next tap the phone is read again and the
    saved order is shown. An order finished while the phone still
    cannot be read is not saved over the one the phone holds. The list
    shows what the phone last gave, not "none done";
  - the Coach's settings: where the phone refused the read as the app
    opened, the first change no longer saves the starting choices over
    the saved ones;
  - a text size on the screen stays when the phone refuses the next
    read of it;
  - the field for copying by hand goes when the student leaves the
    ladders, and when another window saves a ranking;
  - Gary's private class-codes page shows a link only for a code that
    the file in hand holds (the file the page made, or the live file it
    read), and does one thing at a time: "Check the live file" is off
    while a file is being made;
  - the checks: the wording check also compares the two builds in order,
    place by place, so that two labels that change places, a button's
    mark of one character, and a string with no word in it are
    reported; the readings between the two uploads carry their date;
    the test of the upload check writes nothing into the source folder.
  The tenth build (24 Dec 2026), after the audit of the ninth build:
  - access: whenever the app is opened or comes back to the front, it
    looks first at what the phone holds, with or without a signal. So a
    second window that missed the news that access had ended closes when
    the student returns to it; a window left at the front looks again by
    itself;
  - access: an end by the date is saved under the number of the access
    file that gave the date, so that a later file that extends the date
    reopens the app;
  - access: a link for the code the phone already holds no longer makes
    a returning student agree again when the phone refused one read;
  - the Coach's settings: every choice made since a load that failed is
    kept, not only the last one ("Show it only" could turn back into
    "Speak it aloud"); the saved settings are on the screen when the
    Coach is opened; and a change in one window is saved with what
    another window saved meanwhile, not over it;
  - the ladders: a finished order is not saved over an order that
    another window saved for the same ladder meanwhile (that ranking
    stands, and the app says "This phone could not save the ladder; it
    will be gone when you leave."); the second try reads the phone once;
    the list counts a ladder saved in this visit when a read is refused;
  - the text size: a tap on a size shows that size at once; a damaged
    saved value that is a list is not taken for a size;
  - Gary's private class-codes page: a link belongs to its own row and
    is shown only when the file in hand holds that row's code, date and
    mark; a file is made from the rows as they were when the button was
    pressed;
  - the wording check compares the strings of the scripts as the scripts
    hold them, with their spaces, and reads an attribute of one letter.
  The eleventh build (25 Dec 2026), after the audit of the tenth build:
  - THE RULES OF THE ACCESS CHECK, which the code is now written to:
    R1  The phone keeps the number of the newest access file it has ever
        been given, for every window and across restarts. A file with a
        lower number is never applied.
    R2  A code opens the app only if the newest file the phone has been
        given lists it with a date that has not passed.
    R3  Once a code has ended on a phone, only a file at least that new
        which lists it with a date that has not passed reopens it.
    R4  The date has passed when the LATER of the phone's clock and the
        website's time is past the end of the day after "through".
    R5  The file is read when the app opens, when it comes back to the
        front, at Start, when the signal returns, and every ten minutes
        while the app is at the front.
    R6  In doubt, closed. An "ended" that could not be saved is tried
        again until it is saved; a record that cannot be read opens
        nothing.
    gates/access_model.js makes up sequences of events (the web answers
    with the newest file, an older one or not at all; a file is published;
    days pass; the phone's date is set back; a code is entered; a window
    is started again; the phone refuses a save or a read; an answer comes
    late while the other window looks), plays each on the real page in
    two real windows, and checks the rules after every step. It is run
    before a build goes to an auditor;
  - access: the website's time (Gary's ruling A, 24 Dec 2026, 11:54
    p.m.). With every access file it reads, the app notes the time the
    website gives (the answer's Date; on the site that is the time of
    the answer, read on 25 Dec 2026), and it goes by whichever is later,
    that or the phone's clock. A phone whose date is set back no longer
    opens again while it has a signal;
  - access: the newest file number is kept in the phone's store (one
    more small value, emo-seen, where the record does not already carry
    it), so an older file can no longer reopen a code in another window
    or after a restart;
  - access: an "ended" that the phone could not save is saved a moment
    later; a copy left open reads the file at Start, when the signal
    returns and every ten minutes; nothing can keep the file from being
    asked for;
  - access: the entry for phones that had version 4.11 before class
    codes existed is gone (his ruling of 24 Dec 2026, 11:59 p.m.). Its
    dates, 31 October and 17 November 2026, had passed; it now served
    only a phone whose date was set back. A mark for it in an access
    file is ignored. The class-codes page still shows its box "Use for
    phones upgrading from v4.11"; the box does nothing in the app;
  - the Coach: when the phone's own voice is used and it never starts,
    the screen says "This phone did not speak. Turn the volume up, or
    use Show it only." and the coaching goes on on the screen (it used
    to go on with nothing said and nothing shown);
  - the Coach: a look for the recording in the phone's store that never
    finishes no longer keeps the recorded voice away until the app is
    opened again; no line begins in the last six seconds of a timed
    scene, so "Scene" cuts none off; Start stops a voice test; a change
    of settings cannot reach into a scene that is running; and the
    screen lock is asked for again when the phone takes it back;
  - the ladders: "Next ladder" opens the ladder its label shows.
  The twelfth build (25 Dec 2026), after the audit of the eleventh build:
  - Gary's ruling "A" (25 Dec 2026, 11:33 a.m.): the app goes on opening
    with no signal, on what the phone holds. It does not require an
    answer from the website at every opening;
  - access: every valid answer counts. An answer whose request had been
    overtaken (a code was entered while the look at the opening was still
    out) was dropped before its number was kept, so a newer file that had
    withdrawn a code was forgotten and an older one opened the app;
  - access: a saved permission that an older file judged opens nothing
    until a file at least as new as the newest one the phone has been
    given has judged it; and where the record on the phone may have
    changed and cannot be read, the app is closed until it can be. The
    screen then says "Connect to the internet once to open the app.";
  - access: while the app is open, the website's time is never replaced
    by an earlier one, and the time of an answer that is refused does not
    count. It is not stored: a website time that was wrongly late is
    forgotten when the app is closed and opened again;
  - access: a check asked for while a code is being entered runs after
    it. A code that a file left out is opened again only by a file with a
    HIGHER number. Of two different files under one number, only what
    both list counts;
  - access: the newest file number is always kept under its own key
    (emo-seen), beside the record;
  - Start begins a scene only where the app is open, and a scene is
    stopped whenever the app is not open (this sentence was corrected in
    the thirteenth build: Start does not wait for the website; see there);
  - the update: the service worker knows its page by its SHA-256. An
    update in which either page address still gives another page does not
    go through; the version on the phone stays whole, and the phone tries
    again later;
  - the Coach: with "Play a tone before it", no line begins in the last
    seven seconds of a timed scene, and a line whose tone came late does
    not begin where "Scene" would cut it off; the countdown promises only
    coaching that will come; where the look for the recording in the
    phone's store takes too long, the web is asked; a recorded line that
    stops partway is said in full in the phone's own voice; the second
    saying still comes when the phone's own voice breaks off; and "Scene"
    is spoken, or not, as the scene was;
  - the Coach's speech restrictions, by Gary's word (25 Dec 2026, 11:48
    a.m. to 12:32 p.m.): "point of view only: I feel, I am, I want, I
    think" is now "I feel, I am, I want, I think"; "free speech" is now
    "say whatever you like"; and seven joined: "numbers instead of words",
    "use sounds instead of words", "stay silent until you have to speak",
    "speak only while you are using an object", "repeat one word over and
    over", "use a word your partner just said" (six from his own
    documents on restricted dialog) and "exclamations only" (his own).
    There are 24 now;
  - the voice file changed: the eight new recordings (Gemini, the same
    voice) stand at its end, and every earlier recording is where it was.
    The shorter line plays the end of its own recording (until the
    thirteenth build; see there); the recording of "free speech" stays
    in the file and is not used. voice-aoede.bin is
    now 11,273,472 bytes, and a phone that updates downloads it once.
  The thirteenth build (25 Dec 2026), after the audit of the twelfth build:
  - access: a saved permission opens nothing while the phone cannot read
    the number of its newest access file. Before, where the phone refused
    that one read at a start with no signal, a permission that an older
    file had given opened the app; and a code that was accepted just as
    a newer file became known left the app open. The screen says "Connect
    to the internet once to open the app." until the number can be read.
    A phone whose store refuses everything still opened for the visit on
    a code that the website's file listed (CHANGED in the fourteenth
    build, which closes that door; see there);
  - access: the phone now keeps the newest access file itself under
    emo-seen: its number and, for each code, the checksum and the date
    (no code). Before, it kept the number alone, and two different files
    under one number were known as two only while both were in one
    window. Now, in every window and after a restart, only what both
    list counts, each code to the EARLIER of its two dates, and a code
    that one of them left out stays out until a file with a HIGHER
    number lists it. A saved permission that the kept file of its own
    number speaks against (it leaves the code out, or gives it an
    earlier date) opens nothing until the website has answered;
  - access: only an answer that has just arrived from the website opens
    anything. A file that the phone still holds from before can end
    access or refuse a code; it cannot open the app again or accept a
    code. Before, a code that had ended by its date opened again when
    the phone's date was set back and an older answer arrived;
  - access: a renewal that arrived while the phone refused the read of
    its record is saved when the read works again;
  - Start: a scene begins at once, on what the phone holds. The look at
    the access file that Start sets off runs meanwhile, and it stops the
    scene if its answer ends access. Start does not wait for the website:
    waiting would hold back "Go" for up to three seconds on a slow
    connection, for every student. Where the phone already knows that the
    code's date has passed, Start begins nothing;
  - the class-codes page: the page remembers, in the browser it is
    opened in, the highest file number it has made (a number and nothing
    else), and numbers a new file above both that and the live file.
    Before, the page opened again within ten minutes of an upload read
    the earlier live file (GitHub goes on giving it for that long) and
    used again the number it had just used. To change anything, make a
    new file with the page; never upload two different files that carry
    one number;
  - the Coach: where a recorded line cannot be played and fewer than six
    seconds of a timed scene are left, the line is not said in the
    phone's own voice ("Scene" would have cut it off). As before, the
    second saying of "Repeat it after 3 seconds" comes only where six
    seconds are left: ending on time comes first;
  - the voice file: "I feel, I am, I want, I think" is a recording of its
    own, cut from the recording it was the end of and written at the end
    of the file. Before, it was played from the middle of that recording,
    and its first frame leaned on 248 bytes of sound from the frames
    before it. Every earlier recording is where it was. voice-aoede.bin
    is now 11,312,640 bytes and holds 534 recordings, of which 532 are
    used; a phone that updates downloads it once;
  - the update: the service worker stores an answer for one of the
    page's own two addresses only if it is this build's page, whatever
    kind of request brought it. Before, only a request for a page to
    show was checked, and a request of another kind for the page's
    address could put another build's page in the store;
  - the checks: gates/access_model.js has more checks (a record judged by
    the newest file, the newest file kept under emo-seen, nothing ended
    opens again without a file that may open it, a renewal is saved,
    what the store holds opens, Start at its own instant) and more
    events (a second file under one number, days that pass while the
    phone sleeps, a website time that is old, a start while the phone
    refuses a read, a refusal of the number), and plays first the eight
    sequences that the audit asked for. Gate 10 refuses a worksheet in
    which one reading is written twice. Gate 9 reports a change in what
    a control does (its marks) and in the page's language.
  The fourteenth build (25 Dec 2026), after the audit of the thirteenth
  build. One thing in the app is changed, and nothing else:
  - access (finding 157): a code that is typed opens nothing while the
    phone refuses the read of its newest access file (emo-seen). Before,
    a code typed where the phone let the record be neither read nor saved
    was let in "for the visit" although the kept file could not be read.
    A phone that had saved a withdrawal (the record says "ended", or the
    kept file leaves the code out) and at that moment refused both reads
    then accepted the code again from an older answer of the website
    that still listed it, and a scene started. Now such a code waits like
    every other permission: the screen says "Connect to the internet once
    to open the app." (the sentence the app already had), the read is
    tried again every two seconds, and when it works the app opens if
    nothing the phone has kept speaks against the code, or shows that
    access has ended if something does. The cost: a phone that lets the
    app read nothing at all from its store stays closed; in the
    thirteenth build it opened for the one visit. What a phone can read
    still decides everything else: a stored permission that the kept file
    agrees with opens with no signal, as before (Gary's ruling "A"), and
    a code typed where only the record cannot be read, and the kept file
    can, still opened for the visit (CHANGED in the fifteenth build);
  - the checks: gates/access_model.js plays a ninth written sequence,
    which is the audit's own (a withdrawal is saved, the phone then
    refuses both reads, and an older file answers the code typed again),
    and has a new event in its made-up sequences: a code typed while the
    phone refuses a read. On the thirteenth build the ninth sequence
    fails. Gate 9 now reads EVERY mark of every element of the page
    except its id (finding 166): a box that cannot be typed in
    (readonly), a button that takes no tap (inert) and a button that the
    keyboard passes over (tabindex) had changed nothing that the gate
    read.
  Found by the audit of the thirteenth build and NOT corrected in the
  fourteenth (Gary's rule of 25 December, 8:06 p.m.: as few changes as
  possible, so that a working app can be audited and uploaded); each is
  left for v4.17:
  - 158: a phone that held a record from before the kept file existed,
    where two different files were published under one number and the
    student then changed to another code, can forget the earlier of two
    dates for the first code. It needs two files under one number, which
    the class-codes page does not make;
  - 159: a first code entry that is answered by an older copy of the
    access file (GitHub can give one for about ten minutes after an
    upload) while the phone already holds a newer file is told "Connect
    to the internet once to open the app.", and the sentence stays after
    the newer file has arrived. Typing the code again opens the app;
  - 160: a saved value that is there and cannot be parsed is read as
    "nothing saved" (see below, "Not changed, by choice");
  - 161: an access file numbered 0 is read and is not kept. The
    class-codes page numbers from 1;
  - 162: where two windows of the app are open on one phone and one of
    them has just learned of a withdrawal, a tap on Start in the other
    in the instant before it is told can begin a scene, which is stopped
    when that window is told or its own look at the file ends;
  - 163: two class-codes pages that make a file at the same instant can
    give both the same number. One person makes the file, in one
    browser, one page at a time;
  - 164: the machine test of the access check looks at the windows after
    each step has come to rest, and can miss what is wrong only between
    two looks;
  - 165: a recorded line that is asked for with six seconds left and
    whose sound starts three seconds late is cut off by "Scene"
    (corrected in the sixteenth build);
  - 167: the button that offers a new version stands in the part of the
    page that is hidden on the code screen and on the "access has ended"
    screen, so a student who waits on one of those screens is not offered
    it there (the audit read this in the code).
  The fifteenth build (26 Dec 2026), after the audit of the fourteenth
  build. One rule in the access check is made complete:
  - access (finding 168): nothing opens the app while the phone refuses
    the read of the access RECORD. Before, a phone that had saved a
    withdrawal in the record, and could not save it in the kept file
    (emo-seen) before the app was closed, and then refused the read of
    the record at the next opening, accepted the withdrawn code again
    from an older answer of the website. Now a code that is typed while
    the record cannot be read waits, with the sentence the app already
    had ("Connect to the internet once to open the app."). Found while
    correcting it: a window that was open and came back to the front, and
    could not read the record, was let in again by an older answer in the
    same way. It now waits too. The read is tried again every two
    seconds, and the app then opens by itself or shows that access has
    ended. A scene that is running is not stopped because one routine
    look at the record was refused. The cost: a student whose phone
    refuses that read waits, where before a good code opened the app for
    the visit;
  - finding 170: a code typed while the record could not be read is saved
    when the read works, so it is typed once and the agreement is kept.
    Where the phone refuses that save, the sentence about it is shown;
  - finding 169: a permission that goes on waiting keeps the sentence
    that says so. No sentence is new or reworded;
  - the checks: gates/access_model.js plays a tenth and an eleventh
    written sequence (the two routes above) and has a new event; it asks
    that a Start that begins a scene also asks the website, and that the
    scene stops when that answer ends access (finding 171); and the
    exception for a code typed while the record could not be read is
    taken out, because it is no longer needed (finding 172).
  Found by the audit of the fourteenth build and left for v4.17, with 158
  to 165 and 167 above:
  - 173: gate 9 compares visible text and the marks of the page's
    elements. It does not read the marks of script and style, so it does
    not show that every control works; the browser tests do that;
  - 174: with "Repeat it after 3 seconds" and coaching every 15 seconds,
    a recording that starts late (by about two seconds or more) can have
    its second saying cut off by the next coaching (corrected in the
    sixteenth build).
  The sixteenth build (27 Dec 2026), after the audit of the fifteenth
  build. Only the Coach is changed (Gary's ruling "A", 1:19 a.m.); the
  access check is the fifteenth build's, letter for letter:
  - 22: the scene clock goes by the time that has really passed. Before,
    it took one second off each time its timer called, and on a busy
    phone the timer calls late, so a scene ran long. A Pause takes
    nothing off and adds nothing, also where it does not fall on a whole
    second. After a freeze there is one coaching at most, and the next
    comes a full interval later;
  - 165 and 174: a recorded line begins only while it can still end, with
    half a second to spare, before the end of the scene and before the
    next coaching, whichever comes first. A line whose sound comes too
    late for that is not heard; it stays on the screen. Before, it began
    and was cut off. (Finding 174 was about the second saying of "Repeat
    it after 3 seconds"; the rule holds for every line, because after a
    freeze of the phone a first saying could be cut off too.) The scene
    ends on time and the next coaching comes on time. The cost: where sound
    starts late, a long second saying or a long last line is not heard at
    all, where before a part of it was heard. In the phone's own voice,
    whose lines have no known length, a line needs six seconds before the
    next coaching. A tone whose line is given up is stopped with it;
  - 11: on an iPhone or iPad a silent sound keeps the volume buttons on
    the Coach's voice between lines. The app now looks once a second
    whether that sound still moves. If it has stood still for three
    looks, the app starts it again in a gap between lines, twice at most,
    and then shows, once in the scene, the sentence it already had: "To
    adjust the Coach's volume, press the volume buttons while the Coach
    is speaking." It cannot tell whether the buttons really act on the
    voice; only a trial on a phone shows that;
  - 15: the recordings that the phone holds are looked for as soon as the
    app is open and speech is on, and not only when the Coach is opened.
    This uses no data, and Start does not wait for it. At the first use,
    before the recording has been downloaded, the phone's own voice still
    speaks: use Test the voice until the recorded voice is heard;
  - 181: a scene that began without the recording stayed with the phone's
    own voice also after the signal had returned. Now the return of the
    signal asks for the recording, and the next line is said in it;
  - the checks: gates/coach_model.js is new. It plays made-up scenes on a
    clock of its own, with timers and sounds that come late, freezes,
    pauses and taps, and asks ten rules of each. Gate 10 now also
    asks that a copy of the recording that belongs to the build to go
    back to is kept (finding 182).
  The seventeenth build (27 Dec 2026), after the audit of the sixteenth
  build and an outside review of the plan for the corrections (Gary's
  "option A", 1:59 p.m.). No sentence of the app is new or reworded:
  - 183: when the app comes back to the front it looks at the date of the
    code first. Where the date had passed in the background and an earlier
    look at the access file was still out, it stayed open until that look
    had ended, three seconds at most. One cost, accepted: a student whose
    code has been extended, and whose link is being checked in the moment
    in which the old date is found to have passed, taps "I agree" once
    more;
  - 184: Pause tapped when the time was up, in the quarter of a second
    before the timer looked, held a scene that was over at "0:00 to go".
    Now it ends the scene, with "Scene". A scene that is held has time
    left, and the screen shows at least a second;
  - 185: "Coach now" always gives a full interval before the next
    coaching. Tapped just as coaching was due it could give up to a second
    less;
  - 186: a signal that returns while the last request for the recording is
    failing is no longer used up: the app asks once more;
  - 187: where the phone's own voice reports that it began a line and
    never that it ended, or is still in the middle of a line when the next
    one comes, the app does not start the silent sound for the volume
    buttons, because the phone may still be speaking. If that sound has
    stopped meanwhile, the app shows the sentence it already had for that;
  - the checks: gates/coach_model.js begins from the line that was chosen
    and follows it to the ear (189), and the number of a scene brings the
    same scene back (190); it asks more rules, and 29 spoiled copies of the
    page must each fail by the rule that is meant for them.
    gates/access_model.js has a twelfth written sequence (183). Two notes
    are corrected: 297 meanings (191), seventeen wrong worksheets (192).
  Not changed, a limit of the phone's own voice (188): the app cannot know
  how long a phone takes to begin or to speak a line in its own voice, so
  such a line can begin late and be cut off by the next one or by "Scene".
  The recorded voice does not have this fault: use Test the voice until the
  recorded voice is heard. A second one, rare and found by the stricter
  test: where the phone stands still for some seconds just as a recorded
  line begins, that line can be heard once more in the phone's own voice.
  Found by the audit of the fifteenth build and left for v4.17 (none of
  them opens the app for a code that has ended):
  - 175: where a code was typed while the phone refused the read of the
    record, and a newer file that leaves the code out has reached the
    phone since, the older permission can still be written beside it. The
    app stays closed;
  - 176 and 178: after such a refusal, or where a code was left out and is
    listed again, a student can be asked for the agreement again although
    it is saved; with two windows open, one asks and the other does not;
  - 177: the kept number of the newest file can lag behind the record;
  - 179: "I agree" tapped just as the reads work again can say that the
    agreement could not be saved. The second tap works;
  - 180: the machine test skips some of its checks at one step.
  Not changed, by choice: a saved value that is there and cannot be
  parsed (damaged) is still read as "nothing saved", and the next save
  replaces it; refusing to save over it would leave that phone unable
  to save again.
  Left for v4.17: the clock of the word drill after the phone has been
  busy, the word drill when the family is changed, time limits for the update's own
  files, what an update downloads, a line that is said a second time in
  the phone's voice when its recording breaks off partway (finding 122:
  its opening words are then heard twice),
  the same words coming from two types of coaching in a row (finding
  127), a class list with no code in the class-codes page (finding 129),
  the box for version 4.11 phones in that page, how
  iPhones and iPads are recognized, the Help sentence about what the
  phone saves, whether the app should say when a setting could not be
  saved, the sentence about a code that could not be saved where the
  phone still holds an earlier code, a recording that is written into
  an earlier store after the update's last look at that store and
  before the store is removed (finding 68), and a link with a code that does not open the app on a phone
  that holds another working code: the app stays open and says nothing
  about the link (finding 101).
  How to upload, how to make an access file, and what to do when a class
  ends: see NEW IN v4.17 above.

NEW IN v4.15 (22 Dec 2026; built, tested and audited; never deployed, v4.16 takes its place) - more actions and discoveries, and the volume buttons
  The Coach has 298 actions (82 before), 100 discoveries (40 before) and 18
  speech restrictions (14 before). Gary set the eleven categories of actions
  and gave examples for each; Claude added more at his word. The recorded
  voice has 554 recordings in voice-aoede.bin (11.5 MB; it was 6.3 MB).
  Touch: the Coach never tells partners to touch each other. The eight
  actions that required contact are gone. Eight offers of contact joined
  ("offer them a handshake and wait"): the actor offers, and the partner
  chooses. The four lines that pass an object between the partners stay.
  An action is now picked by its category first, each of the eleven with the
  same chance, and then from that category's own shuffled deck, so a large
  category (Sounds and breath, 49) comes up no more often than a small one
  (Copying your partner, 14).
  Discoveries alternate between a specific one ("you discover a letter") and
  a general one ("you discover something useful"), 50 of each.
  Eight discoveries need a building and are passed over at a location that
  is not a building (five before). One, "you are at the edge of a steep
  drop", needs the open air and is passed over at a location that is not
  outside. With "We already have a location" nothing is passed over.
  Four ways of speaking joined the speech restrictions: murmur, mumble,
  mutter, babble.
  Recorded but left out: "stand on one leg" and "walk heel to toe in a
  straight line" (they test balance). Gary ruled on 22 Dec at 11:30 p.m.:
  "leave them out".
  The volume buttons, on iPhones and iPads: while a scene runs with the voice
  on, the app plays a silent sound under the voice, so the phone's volume
  buttons change the Coach's volume at any moment of the scene and not only
  while a line is being said. It starts with Start and ends with Stop, at the
  end of the scene's time, or when the app leaves the screen. No screen and
  no wording changed for it, and nothing new is stored on the phone.

NEW IN v4.14 (22 Dec 2026; deployed 22 Dec 2026, commit c3781ad) - a recorded voice, three ways to say a call, 96 object calls
  The Coach speaks in a recorded voice (Aoede, made with Google's Gemini
  app): 274 recordings, one for each of the 271 different calls and for "Go",
  "Scene" and the line that tests the voice. They are in one file,
  voice-aoede.bin (6.3 MB; MP3 at 96 kilobits a second, the quality Gary
  chose by ear), which the app keeps for use with no signal. Where
  that file is not on the phone, or a phone will not play a recording, the
  Coach uses the phone's own voice, as before.
  Under Voice there is a new choice, "The coaching": "Say it once" (as
  before), "Repeat it after 3 seconds" (the call is said again 3 seconds after
  it ends), or "Play a tone before it" (two soft rising notes, then the call).
  The choice is remembered with the other settings. "Go" and "Scene" are said
  once. Pause, Stop and "Coach now" cancel a repeat, or a call that is
  waiting for its tone to end.
  On a phone the noun "call" reads as a telephone call, so the screens say
  "coaching": "Coaching every" (was "Time between calls"), "Coach now" (was
  "Next call now"), "next coaching in 30 s", and so in Help and the summary.
  The verb "call out" stays; Screen 1 says "your phone will call out".
  The object calls now say what to do: each begins "find or use" ("find or
  use a letter", "find or use something heavy"). There are 50 more of them,
  each naming a quality ("find or use something cold"), so 96 in all and 272
  calls. The call of the dialogue rule "If you engage in an activity, do it"
  is now "do an activity and don't talk about it".
  To change a recording: put its WAV in voice/aoede/raw under its number, then
  run voice/build_voice.py aoede, gates/apply_v414.py and make_app_html.py,
  in that order.
  The words, definitions, situations, ladders, the dialogue rules' titles and
  texts, the locations, the other calls and the access code are unchanged.

NEW IN v4.13 (22 Dec 2026; deployed 22 Dec 2026, commit cf01517) - the Spoken coach's four screens and 640 locations
  The Spoken coach now opens on an overview and leads through four screens:
  1 the overview (with "How to use" in four steps), 2 the types of coaching,
  the time between calls, the scene length and the voice, 3 a location,
  4 the location, a summary of the choices, Test the voice, and Start.
  "<- Back" and the phone's own Back step back one screen. After a scene the
  app returns to screen 4 with the same location. Back during a scene stops
  the scene.
  640 locations in one list (locations.json), dealt like a shuffled deck: no
  location repeats until all have come up, or until the app is closed. They
  are kept in memory only; nothing is stored. Partners with their own place
  tap "We already have a location".
  When the location is outside, or is in the Moving or Nature category, the
  Coach passes over the five discoveries that need a building.
  The calls: "silence, one of you or both" replaces "silent"; "one word per
  exchange" replaces "one word at a time"; "two (three, four, five) words or
  less per exchange" replaces "two (three, four, five) words at a time";
  "statements, not questions" replaces "no questions"; and "speak about what
  you are observing and feeling" is new, the fourteenth speech restriction.
  The Silent switch and the calls to A and B are gone, so there are seven
  types and 222 calls.
  Taking a call is optional, and the text says so everywhere.
  Help, Spoken coach: "The first call comes one interval after Start" (it
  said "Go", which is what the phone says when Start is pressed).
  The words, definitions, situations, ladders, dialogue rules and the access
  code are unchanged.

NEW IN v4.12 (21 Sept 2026; built by Astra, reviewed and amended by Claude 21 Sept 2026; deployed 21 Sept 2026, commit 23b478e) - the agreement screen and the semester cut-off
  Agreement before the three doors, with the same terms folded under Help.
  A class code can arrive in a link or be typed in the installed app. Its end
  date has one full day of grace in the phone's local calendar. An ended
  screen replaces the app and accepts the next class code.
  A fresh, valid access file can extend a date or end a code; failed, slow,
  malformed or non-200 reads do not revoke access. Resume checks cover
  pageshow and visibility changes. Previously installed v4.11 phones can
  use the one-time grandfather path on or before 31 October 2026 (that
  path was taken out in the eleventh build of v4.16).
  The only new phone records are emo-access and emo-agreed.
  All v4.11 word data, definitions, exercises and existing app text remain
  unchanged. The build record is ASTRA_REPORT.md; the review record is
  Scene_Coach_v4.12_Review_21_Sept_2026.md.
  access.json is NOT included in this app directory or archive. It is
  maintained separately with the private Scene Coach — Class Codes.html
  helper. App deploys never upload or overwrite access.json, and compare
  the live file before and after deployment.

NEW IN v4.11 (19 Sept 2026; deployed 19 Sept 2026, commit 86d5097) - the definitions build
  Every word of the seven emotion families (866 words) now carries a short
  definition on its card, under the word and above the intensity scale. A
  definition opens with the noun of the word's own subgroup (Irritation,
  Wariness, Grief ...) and then says what separates the word from its
  neighbors; the 25 words that name their own subgroup (wary, nervous, hurt ...)
  take a first-person sentence instead ("I think there may be a threat, and I
  will proceed carefully."). The definitions were drafted 18 Sept 2026 with
  every word's Merriam-Webster entry opened live, checked by ChatGPT (438
  exceptions, all resolved against a ladder of American dictionaries), and
  approved by Gary (rulings ledger, items 9 to 146). They enter the data
  pipeline as definitions.json (build_master.py -> master.json ->
  build_app_data.py -> D.defs); the existing notes stay on their cards below
  the sample line. Physical States and How You Make Me Feel carry no
  definitions yet. Help, under Words, gains a paragraph that says what a
  definition is and why a word that names its own group is defined in the
  first person (the wording Gary approved on 19 Sept 2026).
  The same work re-filed 26 words into the subgroup their definition opens
  with, and removed one. Where a subgroup is an intensity band the word took
  the nearest intensity inside the band: sensitive, frazzled, stressed out (now Nervous, 2);
  atrabilious (Irritated, 2); grave, depressed (Low, 2); agonize, bereaved,
  crushed, devastated, inconsolable, tormented, tortured (Grief, 4; Despair
  keeps three words); defensive (Ashamed, 3); bewildered, discombobulated,
  disoriented (Thrown, 2). Moved by name with no change of intensity:
  antipathy (Disgust), animosity (Angry, and the Anger family of the Thirteen
  view), withdrawn (Numb), stuck (Want: Bored & Restless), earnest and
  inspired (Eager & Driven), preoccupied (Curious & Absorbed), passive and
  demure (Status: Humble & Deferential). "wary of" is removed (wary remains),
  so the count line reads 1,010 words. The 65 ladders keep their words; the
  placing stored for twelve moved words follows their new intensity (Gary's
  ruling 147 b), so a card and a ladder never disagree.
  Also fixed: eleven words are filed both in an emotion family and in How You
  Make Me Feel (abandoned, betrayed, comforted, encouraged, insulted, let
  down, neglected, provoked, reassured, rejected, threatened). Tapping one
  under its emotion family opened the How You Make Me Feel card, and search
  listed it twice under How You Make Me Feel. Each place now opens its own card.
  Three new build gates (gates/gate11_definitions.py): the genus gate (a
  definition must open with the noun of the subgroup the word is filed in),
  the provenance gate (the text shipped is the text approved, each entry with
  its source) and the family-word gate (no anchor sentence uses a word of its
  own family). Sixteen test scripts, test_v411.js among them.

NEW IN v4.10 (15-18 Sept 2026; deployed 18 Sept 2026, commit ac087e5) - the text build, from the review of every screen's text
  Every screen's text was read on 10 Sept 2026 (29 findings plus two cleanup
  items) and Gary ruled on all 31 on 15 Sept. All of it is in this build, under
  a rulings ledger (gates/ledger_v410.json) that the audits check line by line.
  What a student sees: the count line says 1,011 words (every distinct word the
  app holds, How You Make Me Feel included); the Emotional Vocabulary door and
  Help describe the three tabs (words, situations, ladders); the ladder copy
  says "eight to ten words from one family or one group inside it" and calls
  the app's answer "our placing" everywhere; the Words footer and Help say
  "Tap any word to see it said with the emotion word and without it"; the
  one-family drill names the open family and how many words the app holds for
  it, instead of "nobody holds twenty anger words"; the drill card and subtitle
  use digits; rule 4's title and the Coach's speech restriction both read
  "I feel, I am, I want, I think"; "chitchat", "step around", "the other way
  around"; Fear's THINK line matches its cue; the five How You Make Me Feel
  headings lose their periods; four sample lines use an ellipsis character;
  the Coach's "How to use" is three paragraphs. In Situations: Close neighbors
  round 11 pairs longing with envious (two people and one thing); eight rounds
  lose the emphasis line that gave the answer away (six on 15 Sept, two more on
  16 Sept, each with one showing sentence instead); all fifteen explanations no
  longer share one sentence pattern; seven situations name their particular
  thing; the road test and the chess round are reworded; four pairs of words
  that shared one meaning each have their own (blue/dejected, enraged/wrathful,
  furious/livid, gratified/pleased); the two Oxford links point at the American
  edition. The word card's "Report a problem" link now writes to
  info@bethesdaimprov.com. Sixteen unread fields of the shared copy are gone.
  Also fixed: the one-family drill opened from a Thirteen-families family
  threw an error in v4.9 ("Ten from undefined"); it now works from every family.
  Gary's rulings of 16 Sept: Close neighbors round 4's explanation varied with
  the others; the road test opens "Outside the licensing office"; no drill on
  the Physical States and Body and Energy States screens, whose words are not
  drill words; digits in the drill's heading, the family-screen button and the
  result line ("10 from Anger", "7 in 60 seconds. 10 reached."). Rulings of
  18 Sept, after an independent review of the build: the one-family drill
  belongs to the view it was opened from (from the Thirteen view's Anger it
  says the app holds a hundred and thirteen and counts only those words; the
  Seven view's says a hundred and seventy-one, as before); and a search typed
  with a typographic apostrophe, as an iPhone with Smart Punctuation types it,
  finds what the straight one finds; and Help says the harder drill sits at the
  foot of every emotion family's own screen.

NEW IN v4.9 (10 Sept 2026) - the design pass and the tab restructure (deployed 10 Sept 2026, commit 8fa3309)
  From ChatGPT's review of v4.8's appearance: the empty search count takes no
  space, Clear appears only with text, the segmented controls are 48 px (44
  for the small ones), the word heads its own panel, the intensity scale is a
  scale of marked steps rather than five boxes, the doors carry a chevron, the
  Spoken coach pauses and resumes, the Practice round line counts the words
  settled ("2 of 6 done"), every emotion word is in the serif, the family and
  subgroup names are in title case, the "?" button says "Help", the Name it
  choices are one segmented control per word and the situation is set as a
  quotation with a rule down its left edge. Then the tabs became Words,
  Situations and Ladders: the ladder moved into Ladders ("One below, one
  above"; "Put a ladder in order" first), the naming drill into Words as
  "Against the clock" (twenty across all families, ten from one family when
  opened from a family's own screen), and the search block moved below the
  families.

NEW IN v4.8 (9 Sept 2026) - fifteen rounds in each of the four Practice exercises (deployed 9 Sept 2026, commit 8eb14a1)
  "How might they respond?", "Name it", "Close neighbors" and "One detail
  changes" each have fifteen rounds instead of five: forty new rounds and 232
  new word meanings, so the Practice glossary is 298 words, every one with its
  Merriam-Webster link on the screen. The new rounds were drafted from a brief
  with fourteen hard constraints (allowed vocabulary, no word reused, a spread
  across the seven families and the five intensities, situation length, the
  form of every reading and comparison). Every constraint a script can judge
  was checked twice, by our own checker and by the validator that came with
  the package, against the merged file rather than the package. All 243 cited
  dictionary pages were fetched and read; thirteen of the 232 meanings carry
  Gary's wording rather than ChatGPT's, and the other 219 stand as written.

  Four of the new Close neighbors rounds paired a character trait against a
  feeling, which the app's own word list contradicts - it files each pair in
  the same family at the same intensity. On Gary's ruling they were replaced
  by feeling-against-feeling pairs: "The forgotten container" (disgusted /
  appalled), "The glassblower's window" (interested / engrossed), "A
  neighbor's new bicycle" (longing / jealous) and "Waiting on the panel"
  (assured / sanguine). Contemptuous, nosy, covetous, possessive and smug
  leave the Practice glossary; appalled, engrossed, jealous, longing and
  sanguine take their place, each meaning taken from the Merriam-Webster
  sense read on the day.

  Also in this build, on Gary's rulings of 9 Sept 2026:
    - the Practice list reads The ladder, How might they respond?, Name it,
      Close neighbors, One detail changes, Name 30 in a minute. The naming
      drill moves from the top to the bottom.
    - the description under "Name it" is now "Find the emotions that fit your
      response in each situation."
    - the line above every Word meanings list explains the root-form sources:
      where the dictionary has no entry for the word itself, the source shown
      is the entry the word is formed from.
    - the two end-of-exercise lines say fifteen instead of five, and three
      labels held in the data file but never displayed were corrected from
      five and twenty to fifteen and sixty, so that nothing in the file
      contradicts what the app does.
    - the three buttons in the bar at the bottom of every inner screen mark
      the open one with aria-current instead of aria-selected. Nothing looks
      different; a screen reader can now say which section you are in, which
      it could not before. This corrects a defect that was in the deployed
      v4.7 build on every inner screen.

  The five rounds already live are unchanged and still come first, and the
  931 words, the 65 ranking ladders, the twelve dialogue rules and the
  Coach's calls are byte-for-byte what v4.7 deployed. The merge ran under a
  ten-gate build protocol kept in scene-coach-source/gates/.

NEW IN v4.7 (7 Sept 2026) - the Spoken coach deals each kind of call from a shuffled deck (deployed 8 Sept 2026, commit 0cebb72)
  Actions, objects, discoveries, body states, speech restrictions, silent
  switches and dialogue rules are each dealt from a shuffled deck: no call
  of a kind is repeated until every call of that kind has been spoken once,
  and a fresh deck never opens with the call that closed the last one.
  Before this, only the immediately previous call of a kind was avoided, so
  the third call could repeat the first (Gary noticed it using "Next call
  now"). The decks live in memory for the session. Nothing else changed.

NEW IN v4.6 (7 Sept 2026) - six Practice exercises (deployed 7 Sept 2026, commit 064dad7)
  PRACTICE is a list of six rows, each opening its exercise on its own screen
  with "<- All exercises" at the top (Gary's Decision 2 of 7 Sept 2026,
  replacing the folded cards of Decision 7). Name 30 in a minute and The
  ladder are unchanged in wording and behavior. "Move your partner" is
  rebuilt as "How might they respond?" (a situation, five words, a rank of
  1 to 5 or Not sure for each, ties allowed, then the readings in the order
  you ranked them and a word comparison), "Name it" is rebuilt with its title kept (a situation,
  six words each marked Might feel / Wouldn't feel here / Not sure, fit
  ranks for the Might feel words, then a comparison and a reflection
  choice; no typing box, no "Show our word"), and two are new: "Close
  neighbors" (two nearby words, the detail that guided you, then which word
  the wording emphasizes) and "One detail changes" (up to three words, or
  None of these / Not sure; one new fact; choose again; before and after).
  Five rounds each, twenty in all, with short word meanings under "Word
  meanings" (53 in the package, 66 after Gary's revisions), each linking to
  its dictionary entry (Merriam-Webster; Oxford Advanced Learner's
  Dictionary for "aggrieved" and one sense of "bitter").
  The four come verbatim from ChatGPT's approved package of 7 Sept 2026
  (kept in the source folder as practice_exercises.json, practice_copy.json
  and practice-handoff-7-sept-2026/). Nothing is scored, recorded or kept;
  a round can be skipped; the end of an exercise offers the other three and
  "Try these rounds again"; Back, the crumb and "Choose another exercise"
  return to the list of six. The "?" sheet's Practice paragraph names the
  six. The ranks are rows of tappable numbers rather than the package's
  drop-downs (tapping over pickers, Gary's ruling of 7 Sept 2026).
  Later on 7 Sept, after Gary's review of the content, the app's copy of the
  approved text was revised (the package itself is kept as approved): "Not
  sure" is the one uncertainty label in all four exercises (the package's
  "Hard to judge" and "I'm not sure" are gone); Name it's instruction says
  "fit, not intensity"; Close neighbors is written in the third person and
  its fifth round is a moment rather than a years-long state; the promotion
  round of How might they respond? offers "disappointed" in place of
  "indifferent"; "wistful" replaces "sorrowful" in One detail changes; and
  package, cabinet and roommate replace parcel, cupboard and housemate.
  Then, on his agreement: round 1 of How might they respond? says "Feeling
  affectionate," like the other four, and every round of that exercise
  lists your own feeling's meaning first under Word meanings; its intro
  begins "Each round puts you in a moment with a partner."; and thirteen
  repeated words were replaced from the app's own vocabulary (vindicated,
  bittersweet, detached, calm, unconcerned, unmoved, unbothered, impatient,
  let down, crestfallen, dismayed, flustered, sheepish), each with a meaning
  checked against Merriam-Webster, so "indifferent" survives only once and
  the exercises use 63 distinct words instead of 50.

NEW IN v4.5 (6 Sept 2026) - copyright notice (deployed 6 Sept 2026, commit 4ac0279)
  The notice "© 2026 Gary Jacobs. All rights reserved." is on the home screen
  under the doors, at the foot of the "?" sheet beneath the build stamp, in a
  comment at the top of index.html, and at the top of this file. Nothing else
  changed.

NEW IN v4.4 (6 Sept 2026) - after the usability review (deployed 6 Sept 2026)
  THREE DOORS: the landing page has Emotional Vocabulary, Dialogue rules and
  Spoken coach (the Coach is a door of its own). The same three names sit in
  a bar at the bottom of every inner screen; Words / Practice / Ranking are
  a row under the Emotional Vocabulary title. "<- Home" stays at the top.
  Under the doors: "Install on your phone" (opens the steps) and "Make the
  text bigger" (opens the text-size control).
  WORDS: opens on a grid of the seven families, two to a row, each tile
  with the family's color bar and three of its subgroup names (first,
  middle, last). Physical states and How you make me feel sit below under
  "Also explore". Thirteen tiles in the Thirteen view. Tap a tile and the
  family has its own screen: "<- All families", the name and cue, a row of
  subgroup links that jump down the family, the THINK / WANT / NEXT lines,
  the words. In STATUS the subgroup names stand alone (CONFIDENT, GUILTY)
  with "high status" / "mid-level status" / "low status" as a caption.
  The word card has two captions, "With the emotion word:" (the reflective
  form) and "Without the emotion word:" (the line), the five-step intensity
  scale (Faint - Low - Mid - High - Extreme) with the word's step marked,
  and a Close button. The intensity digit on each chip is at full contrast.
  Search has a visible label ("Search words"), a Clear button, one scope
  for both views, and two tiers: words first, then "Found in a sample
  line". The view switch reads "Seven families / Thirteen families" under
  "Show the words in:". Words comes back where you left it when you return
  from another screen in the same session.
  "Family" is the one word for the grouping everywhere; nothing in the app
  refers to looking at a list during a scene.
  SPOKEN COACH: two states. Before a scene: a status line (Ready / Stopped -
  tap Start for a new scene / Finished), the one-sentence purpose, a summary
  of what Start will do ("It will call out actions, out loud, every 30
  seconds for 5 minutes."), Test the voice, a large Start, and two folded
  panels, Settings (preset, one row per call type, "Time between calls",
  scene length with "No time limit", voice) and How to use. While a scene
  runs: "Scene running - 4:32 to go" (or "no time limit"), the last call in
  large type, a dominant Stop and a smaller "Next call now"; the settings
  are out of sight. Stop, leaving the screen and the screen going dark all
  lead to the same Stopped state.
  PRACTICE: four folded cards, each with its name and a one-line purpose;
  one opens at a time. The ladder, Move your partner and Name it show
  their first item as soon as they open. Name it has a typing box; "Show
  our word" shows what you typed beside our word (nothing is kept). The
  ladder drill keeps one pair of neighbors until "New word"; its labels
  are "a less intense emotion" / "a more intense emotion". Name 30 hides
  its switches while the clock runs.
  RANKING: ladders grouped by family ("FEAR - 8 ladders - 2 done"), rows
  "Fear 1 of 8 - ladder 3", "Done" as a word, Copy beside the progress
  line. Inside a ladder: "Tap the least intense emotion." then "Of the
  emotions remaining, tap the least intense."; "3 of 9 placed" with Undo
  beside it; "least intense" and "most intense" as horizontal labels;
  when full, "As you ranked them" / "As we classify their intensity".
  "Do this one again" asks once ("Start this ladder again? Your finished
  order will be replaced." - Start again / Keep it).
  DIALOGUE RULES: full-width group headings with counts, the twelve titles
  in a vertical list (tap one to open that rule), "Example 2 of 4", Next
  scrolls to the rule's title, larger Yes / No tags.
  ? SHEET: titled "Help, text size and appearance"; Close at the top; Text
  size and Appearance first; the topics folded; the install steps; the
  build stamp last. "Remember the seven families: fear, anger, sadness,
  joy, want, status, surprise." The sentences about holding the phone
  during a scene are gone.
  TYPE AND COLOR: subgroup labels 0.8125 rem, intensity digits 0.75 rem at
  full contrast, bar labels 0.9375 rem, cue and note lines 0.875 rem, tags
  0.8125 rem. Darker text variants of JOY, SURPRISE, WANT, HOW YOU MAKE ME
  FEEL and PHYSICAL (and LOVE and CALM in the Thirteen view) for small text
  and selected chips; muted gray #5F5950; Yes green #2A7252; the dark
  theme's update bar in dark ink. Family names and color bars keep their
  hues. The dismiss on the install line is 44 x 44.
  SYSTEM BACK: every screen change is a history entry, so the Android
  Back gesture and the iPhone edge swipe return to the previous screen
  instead of leaving the app; only from the home screen do they leave.
  "<- All families", "<- Groups", "<- All ladders" and Close on the "?"
  sheet step back through that history; "<- Home" returns to the start.
  A reload still lands on the home screen.
  MANIFEST: the description no longer carries a word count that was out
  of date, and the two screenshots Android shows on its install sheet are
  of this version (the Words grid; a word card).
  SECOND BUILD, LATER ON 6 SEPT (after Gary's look at the phone): the
  Coach's "Point-of-view scene" preset is gone (the dialogue rules cannot
  be called at random; "start in silence" does not apply once a scene has
  begun), so Settings holds What it calls, Time between calls, Scene
  length and Voice. On a family's screen the row of group names now has a
  caption above it, "The words are in these groups. Tap one to jump to
  it.", and each name carries its count (WARY 17), so a first-time reader
  does not take the names for an exhaustive list of the family's emotions.
  The "Dialogue rules" call type stays, but rule 1's call ("start in
  silence") is no longer among the calls: it applies only before a scene
  has begun. Eleven rule calls; the walk still has twelve rules.
  TESTS: every script runs on 320, 393 and 430 px, at Regular / Large /
  Larger and in light and dark (matrix.js); test_v44.js covers the doors,
  the bar, the grid and family screens, the Coach states and Name it;
  test_words.js measures taps and distance to the deepest word in every
  family; test_back.js covers system Back.

NEW IN v4.3 (5 Sept 2026) - after the independent review
  WORDS: 65 words that named a trait, a judgment or someone else's conduct
  (villainous, cruel, bathetic, irascible, chivalrous...) are out; five
  received states (deceived, tyrannized, victimized, enslaved, subjugated)
  moved to HOW YOU MAKE ME FEEL; 28 everyday and faint words added (down,
  blah, bummed, pissed off, freaked out, heartache, in love...); 50 words
  refiled (numb and its kin out of CALM into a new SADNESS group NUMB; guilt
  words into STATUS LOW - GUILTY; smug and superior to ARROGANT; awestruck to
  SURPRISE; five PHYSICAL groups). 132 sample lines rewritten to be shorter,
  spoken and legible. 931 words in all.
  TYPE IT AND SEARCH accept 180 other forms (anger, hate, jealousy, burnt
  out...) and count each with its word once.
  COACH: cannot start with nothing to call; options lock while a scene runs;
  the first call comes one interval after Go; the point-of-view preset locks
  the interval and is remembered; Test the voice button and a message when
  the phone cannot speak; discoveries are about the place, never the
  partner.
  PRACTICE: "Can you see it?" removed (it asked an actor to play a chosen
  emotion). The ladder compares like with like (by the thirteen categories)
  and includes noun-only words. "Move your partner" can start from a faint
  word.
  WORDS: tapping a word opens its card directly under the word, not below
  the whole group. Home-screen family buttons clear any search.
  RANKING: ladders rebuilt from the original list plus the 105 most common
  of the added words; the rare additions stay in Words but out of the
  homework. Earlier saved rankings do not match and are cleared.
  DRAW removed: it handed the actor an emotion to carry into a scene.
  HOME SCREEN: the seven-families block (v4.2) is gone; the landing page
  is the two doors again. The families are one tap away behind Emotional
  Vocabulary.
  DIALOGUE RULES: Gary's new example pairs for rules 5, 9 and 12.
  ? SCREEN: reworded where it was out of date.

NEW IN v4.1 (3 Sept 2026)
  TEXT SIZE: the ? screen has a Regular / Large / Larger switch beside
  Appearance, saved on the phone. Regular is a touch larger than v4; the
  sizes are fixed, the same on every phone. The ? screen has headings.

NEW IN v4 (2 Sept 2026)
  APPEARANCE: the ? screen has an Automatic / Light / Dark switch, saved on
  the phone; Automatic follows the phone's own setting. The Words footer
  and the ? screen show the build date and time, so you can tell whether a
  phone has the latest version.
  NAME: the app is now called Scene Coach (icon label too). Phones that
  installed it under the old name keep that label until it is re-added.
  TWO DOORS: the app opens on a landing page with two large buttons,
  Emotional Vocabulary (words, coach, drills, ranking) and Dialogue rules.
  "<- Home" at the top of every screen returns to it.
  DIALOGUE RULES: twelve rules in three groups - Before you speak, What to
  say, How to say it. Tap a group and walk the rules one at a time, each
  with a line that breaks it (No, red) and a line that keeps it (Yes,
  green); Another example, Previous rule, Next rule. (The rule of the day
  was removed in v4.2 at Gary's request.) The Coach has a "Dialogue rules"
  switch that calls the rules aloud.
  RANKING tab (replaces Whelan's thesaurus, removed 2 Sept for copyright and
  because his categories were not adopted): ladders drawn from the
  thirteen categories (physical states left out), each up to ten words
  spanning faint to extreme, fixed and the same on every phone; the student
  taps the least intense emotion first; when the ladder is full the app shows our
  rung beside each word, no score.
  COACH tab (labelled Caller until 2 Sept): put the phone on a chair and play a scene; at a set interval
  (15-90 s) it calls out - aloud, offline - an action, an object, a
  discovery, a body state, a speech rule, a silent switch, or "heighten". Pairs practice without a coach. Nothing is recorded.
  PRACTICE tab: Name 30 (no scores kept), the Ladder flashcard, and
  "Can you see it?" for two at home. Drill history and personal bests
  removed at Gary's request; only finished ladders are saved, on the phone.

NEW IN v3 (1 Sept 2026)
  Seven families replace six (WANT split out of JOY; STATUS sub-groups by
  meaning - the old sheet had "helpless" under HIGH - ARROGANT, an error).
  THINK / WANT / NEXT lines under each family. HOW YOU MAKE ME FEEL strip.
  Drill tab. Whelan tab. Bottom navigation. Student data (drill scores,
  Whelan sheets) stays on the student's phone; nothing is sent anywhere.

FILES (upload all of them, exactly as named)
  index.html               the whole app
  manifest.webmanifest     tells the phone it is installable
  sw.js                    lets it work offline
  icon-192.png             } icons
  icon-512.png             }
  icon-512-maskable.png    }
  apple-touch-icon.png     }
  shot-1.png  shot-2.png   screenshots Android shows on its install sheet

----------------------------------------------------------------------------
STEP 1 - PUT IT ONLINE  (already done on 2 Sept 2026 - kept for reference)
----------------------------------------------------------------------------
Installing to a home screen requires a real https address, so the files have
to live on the web. GitHub Pages is free and does not expire.

  1. Go to github.com -> Sign up (free). Confirm the email.
  2. Top-right "+" -> "New repository".
       Repository name:  emotion
       Public.  Click "Create repository".
  3. On the page that appears click "uploading an existing file".
  4. Drag ALL the files listed above into the box. Click "Commit changes".
  5. Click "Settings" (top of the repo) -> "Pages" (left sidebar).
       Under Build and deployment -> Branch: choose "main", folder "/ (root)".
       Click Save.
  6. Wait 1-2 minutes, reload that Pages screen. It shows your address:
       https://garymartinjacobs-spec.github.io/emotion/
     Open it on your phone. That link is yours for as long as you want it.

----------------------------------------------------------------------------
STEP 2 - INSTALL IT ON YOUR OWN PHONE FIRST
----------------------------------------------------------------------------
iPHONE  (must be Safari - Chrome on iPhone cannot install web apps)
  1. Open the link in Safari.
  2. Tap the "..." button at the right end of the address bar.
       (iOS 18 or earlier: tap the Share button - the square with an arrow.)
  3. Tap "Share", then scroll and tap "Add to Home Screen".
  4. Leave "Open as Web App" switched ON. Tap "Add".
  5. Find the green "Scene Coach" icon on your home screen. Open it.
  6. Turn on Airplane Mode and open it again. It should still work.

ANDROID  (Chrome)
  1. Open the link in Chrome.
  2. Either tap the "Install" button the app shows at the top, or
     tap the three-dot menu (top right) -> "Add to Home screen" or "Install app".
  3. Tap "Install".
  4. Open "Scene Coach" from the home screen or app drawer.
  5. Turn on Airplane Mode and open it again. It should still work.

If an install option does not appear on Android, use the page for 30 seconds
and tap something - Chrome waits for a little engagement before offering.

----------------------------------------------------------------------------
STEP 3 - GIVE IT TO STUDENTS
----------------------------------------------------------------------------
Send them the link (text, email, or on the board). Nothing to download.
Hand out the one-page "Getting the app" sheet, or point them at the "?"
button inside the app, which has the same steps.

In class, the fastest route: everyone opens the link, everyone taps "..."
(or Share) -> "Add to Home Screen" together. Two minutes.

----------------------------------------------------------------------------
UPDATING IT LATER
----------------------------------------------------------------------------
Upload the new files to the same repository (drag them in; GitHub replaces
the old ones). Every rebuild stamps sw.js with a new version, so phones pick
up the change the next time they open the app with a connection - no need
for anyone to reinstall.
Since v4.16 the order matters, and not every file is uploaded: follow "How
to upload this build" under NEW IN v4.17 near the top of this file (the
voice file first, when it has changed; then the page and this README; sw.js
last; each checked by checksum; access.json never).

----------------------------------------------------------------------------
IF YOU NEVER PUT IT ONLINE
----------------------------------------------------------------------------
index.html works on its own from any browser, any device, forever - email it
to yourself and open it. You lose only the home-screen icon and offline mode.

v4.2 (4 Sept 2026)
  420 words added (968 in all: 909 emotion words + 59 physical states, plus the
  86 how-you-make-me-feel words), from Whelan's dictionary and the words the
  naming drill had rejected. Home screen shows the seven families at a glance;
  tap one for its words. Coach: "Point-of-view scene" preset; "four words at a
  time" and "move before you speak" speech restrictions. Practice: "Move your
  partner" and "Name it" drills; physical states typed in the naming drill are
  shown in gray and not counted. Each word card has "Report a problem with this
  word" (email). "A newer version is ready - tap to reload" bar replaces the
  automatic reload. Dialogue rules: rules 2 and 3 reworded, point-of-view and
  stay-in-the-present explanations rewritten, "Exclaim; don't label" moved to
  How to say it (rule 12); rule of the day removed (too busy; twelve rules
  are easy to browse).
