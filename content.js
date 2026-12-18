/* Track 1: How computers work. Weeks 1-2. Each lesson is about 15 minutes: read, play with the widget, take the quiz. */
window.COURSE = {
  id: 'hcw', title: 'How computers work',
  sub: 'From a single switch to a machine that adds. The same path the Nand2Tetris course takes, one step a day.',
  weeks: [
  { n: 1, title: 'Bits and numbers', goal: 'Read and write numbers the way a computer stores them.',
    lessons: [
    { id: 'w1l1', title: 'A computer is a pile of switches', mins: 12,
      body: [
        {p: 'Strip away the screen, the case and the software, and a computer is billions of tiny switches. Each switch is either on or off. Nothing in between counts.'},
        {p: 'One switch holds one <b>bit</b>: a 1 (on) or a 0 (off). On a chip, "on" is a voltage near the supply (around 1 volt in a modern CPU) and "off" is near 0 volts. The circuit only has to tell the two apart, which is why digital computers are so reliable: a little electrical noise does not turn a 1 into a 0.'},
        {h: 'Why only two states?'},
        {p: 'You could build a computer with ten voltage levels, one per decimal digit. People tried. It is far harder to tell ten levels apart than two, and the parts get slower and more error-prone. Two states won because a switch that is either fully on or fully off is the simplest thing to build billions of times.'},
        {h: 'What bits can stand for'},
        {p: 'A bit means nothing on its own. Meaning comes from agreeing what a group of bits stands for. The same eight bits <code>01000001</code> can be the number 65, the letter A, part of a color or part of an instruction. Everything in this course is about those agreements, and about the circuits that act on them.'},
        {w: 'switches'},
        {note: 'Flip the switches. With 3 switches there are 8 different patterns. Each extra switch doubles the count: n switches give 2<sup>n</sup> patterns.'}
      ],
      quiz: [
        {q: 'What does one bit hold?', o: ['One of two values, 0 or 1', 'One decimal digit, 0 to 9', 'One letter', 'One byte'], a: 0, why: 'A bit is the smallest unit: one switch, on or off.'},
        {q: 'How many different patterns can 4 bits make?', o: ['4', '8', '16', '32'], a: 2, why: 'Each bit doubles the count: 2 x 2 x 2 x 2 = 16.'},
        {q: 'Why do computers use two voltage levels instead of ten?', o: ['Two levels are far easier to tell apart reliably and build billions of times', 'Ten levels would use more power to display', 'Binary was required by law', 'Ten levels cannot store numbers'], a: 0, why: 'Telling "high" from "low" is robust against noise; ten levels are not.'},
        {q: 'The bits 01000001 mean...', o: ['Always the number 65', 'Always the letter A', 'Whatever the agreed format says: a number, a letter, a color...', 'Nothing, 8 bits are too few'], a: 2, why: 'Bits only mean something under an agreed format.'},
        {q: 'How many patterns can 10 bits make?', o: ['20', '100', '512', '1024'], a: 3, why: '2^10 = 1024. Worth remembering: 10 bits is about a thousand.'}
      ]},
    { id: 'w1l2', title: 'Counting in binary', mins: 15,
      body: [
        {p: 'You already know place value. In the decimal number <b>407</b>, the 4 is worth 4 hundreds, the 0 is worth 0 tens and the 7 is worth 7 ones. Each place is worth 10 times the place to its right because there are 10 digits.'},
        {p: 'Binary works the same way with only two digits, so each place is worth <b>2 times</b> the place to its right: 1, 2, 4, 8, 16, 32, 64, 128...'},
        {ex: '1011 in binary\n= 1x8 + 0x4 + 1x2 + 1x1\n= 8 + 0 + 2 + 1\n= 11'},
        {h: 'Decimal to binary'},
        {p: 'To go the other way, take the biggest place value that fits, write a 1 there, subtract, and keep going. For 13: 8 fits (5 left), 4 fits (1 left), 2 does not fit, 1 fits. So 13 = <code>1101</code>.'},
        {h: 'Counting'},
        {p: 'Counting in binary looks like an odometer with only 0 and 1 on each wheel: 0, 1, 10, 11, 100, 101, 110, 111, 1000. When a place goes past 1 it rolls back to 0 and carries 1 to the left, exactly like 9 rolling over to 10 in decimal.'},
        {w: 'binary8'},
        {note: 'Tap the bits to turn them on. Try to make 100, then 255. The rightmost bit is called the least significant bit, the leftmost the most significant bit.'}
      ],
      quiz: [
        {q: 'What is binary 110 in decimal?', o: ['3', '6', '110', '12'], a: 1, why: '1x4 + 1x2 + 0x1 = 6.'},
        {q: 'What is decimal 9 in binary?', o: ['1001', '1100', '0111', '1010'], a: 0, why: '9 = 8 + 1, so the 8s place and the 1s place are on: 1001.'},
        {q: 'What comes right after 0111 when counting in binary?', o: ['1111', '1000', '0112', '0110'], a: 1, why: 'All the 1s roll over to 0 and a 1 carries into the next place, like 0999 + 1 = 1000.'},
        {q: 'What is the largest number 8 bits can hold (no negatives)?', o: ['128', '256', '255', '127'], a: 2, why: '11111111 = 128+64+32+16+8+4+2+1 = 255. There are 256 patterns, from 0 to 255.'},
        {q: 'In binary, each place to the left is worth...', o: ['10 times more', '2 times more', '1 more', '8 times more'], a: 1, why: 'Base 2: places are 1, 2, 4, 8, 16...'}
      ]},
    { id: 'w1l3', title: 'Bytes, hex and text', mins: 15,
      body: [
        {p: 'Eight bits make a <b>byte</b>. A byte holds 256 patterns, enough for a small number, one letter, or one color channel. Memory and file sizes are counted in bytes: a kilobyte is about a thousand bytes, a megabyte about a million, a gigabyte about a billion.'},
        {h: 'Hexadecimal'},
        {p: 'Long strings of 0s and 1s are hard for people to read, so programmers write bits in <b>hex</b> (base 16). Hex uses 0-9 and then A-F for 10 to 15. One hex digit stands for exactly 4 bits, so a byte is always two hex digits.'},
        {ex: '1111 0001  ->  F 1  ->  0xF1\n0100 1010  ->  4 A  ->  0x4A = 74'},
        {p: 'The <code>0x</code> in front just says "this is hex". You have seen hex already in web colors: <code>#3DDC97</code> is three bytes, red 0x3D, green 0xDC, blue 0x97.'},
        {h: 'Text is numbers'},
        {p: 'Letters are stored as numbers by agreement. In <b>ASCII</b>, A is 65, B is 66, a is 97, the digit 0 is 48 and a space is 32. Modern text uses <b>Unicode</b> (stored as UTF-8), which keeps the ASCII numbers for those characters and adds over a hundred thousand more for every language and symbol.'},
        {w: 'ascii'},
        {note: 'Type a short word and see the bytes the computer actually stores. Notice that lowercase letters are exactly 32 more than uppercase: one bit apart.'}
      ],
      quiz: [
        {q: 'How many bits are in a byte?', o: ['4', '8', '10', '16'], a: 1, why: 'A byte is 8 bits: 256 patterns.'},
        {q: 'What is hex 0x1F in decimal?', o: ['31', '115', '16', '25'], a: 0, why: '1x16 + F(15) = 31.'},
        {q: 'How many bits does one hex digit stand for?', o: ['2', '4', '8', '16'], a: 1, why: '16 values = 2^4, so one hex digit = 4 bits, two hex digits = one byte.'},
        {q: 'In ASCII, A is 65. What is C?', o: ['66', '67', '99', '3'], a: 1, why: 'Letters are in order: A 65, B 66, C 67.'},
        {q: 'The web color #FF0000 is...', o: ['Full red, no green, no blue', 'Full green', 'White', 'Black'], a: 0, why: 'Red = 0xFF (255), green = 0, blue = 0.'}
      ]},
    { id: 'w1l4', title: 'Adding in binary', mins: 15,
      body: [
        {p: 'Binary addition follows the same steps you learned in school: add one column at a time from the right, and carry when a column overflows. There are only four cases for one column:'},
        {ex: '0 + 0 = 0\n0 + 1 = 1\n1 + 0 = 1\n1 + 1 = 10   (write 0, carry 1)'},
        {p: 'With a carry coming in, one more case appears: 1 + 1 + 1 = 11 (write 1, carry 1).'},
        {ex: '   carry  1 1 1\n          0 1 1 1   (7)\n        + 0 0 1 1   (3)\n        ---------\n          1 0 1 0   (10)'},
        {h: 'Overflow'},
        {p: 'A computer adds numbers of a fixed width, say 8 bits. If the answer needs a 9th bit, that bit has nowhere to go and is dropped: 255 + 1 in 8 bits gives 0. This is called <b>overflow</b>. Old video games show it: a score or counter that wraps from its maximum back to 0.'},
        {p: 'Next week you will build the circuit that does one column of this, and then chain it into a full adder. Every CPU you have ever used adds this way.'},
        {w: 'adder'},
        {note: 'Set two 4-bit numbers and watch the carries ripple from right to left. Try 1111 + 0001 to see overflow.'}
      ],
      quiz: [
        {q: 'What is 1 + 1 in binary?', o: ['2', '10', '11', '0'], a: 1, why: '1 + 1 = 2, and 2 in binary is 10: write 0, carry 1.'},
        {q: 'What is 0101 + 0011?', o: ['1000', '0110', '1001', '0111'], a: 0, why: '5 + 3 = 8 = 1000.'},
        {q: 'In one column, 1 + 1 + carry 1 gives...', o: ['write 0, carry 1', 'write 1, carry 1', 'write 1, carry 0', 'write 0, carry 0'], a: 1, why: '1+1+1 = 3 = binary 11.'},
        {q: 'In an 8-bit adder, 255 + 1 gives...', o: ['256', '0, because the 9th bit is lost (overflow)', 'An error that stops the computer', '255'], a: 1, why: 'The result wraps around: the carry out of the top bit has nowhere to go.'},
        {q: 'Binary addition starts from...', o: ['The leftmost column', 'The rightmost column', 'Either end', 'The middle'], a: 1, why: 'Carries move leftward, so you start at the right, just like decimal.'}
      ]},
    { id: 'w1l5', title: 'Negative numbers', mins: 15,
      body: [
        {p: 'Switches have no minus sign. So how does a computer store -5? The answer almost every computer uses is called <b>two\'s complement</b>.'},
        {h: 'The idea'},
        {p: 'In 4 bits there are 16 patterns. Two\'s complement gives half of them to negative numbers: <code>0000</code> to <code>0111</code> mean 0 to 7, and <code>1000</code> to <code>1111</code> mean -8 to -1. The leftmost bit tells you the sign: 1 means negative.'},
        {p: 'The trick is that the leftmost place is worth a <b>negative</b> amount. In 4 bits the places are -8, 4, 2, 1. So <code>1011</code> = -8 + 2 + 1 = -5.'},
        {h: 'Making a number negative'},
        {ex: 'flip every bit, then add 1\n\n5   = 0101\nflip  1010\n+1    1011  = -5'},
        {h: 'Why this design won'},
        {p: 'With two\'s complement, the same adder circuit adds positive and negative numbers with no extra work. 5 + (-5) = 0101 + 1011 = 1 0000; the carry falls off the end and you get 0000. That is why subtraction in a CPU is just "flip, add 1, then add": no separate subtractor is needed.'},
        {w: 'twos'},
        {note: 'Tap bits to see the same 4-bit pattern read as unsigned (0 to 15) and as two\'s complement (-8 to 7).'}
      ],
      quiz: [
        {q: 'In 4-bit two\'s complement, what is 1111?', o: ['15', '-1', '-7', '-15'], a: 1, why: '-8 + 4 + 2 + 1 = -1.'},
        {q: 'How do you make a number negative in two\'s complement?', o: ['Flip the left bit only', 'Flip every bit, then add 1', 'Add 1, then flip', 'Reverse the bit order'], a: 1, why: '5 = 0101, flip to 1010, add 1: 1011 = -5.'},
        {q: 'What range does 8-bit two\'s complement cover?', o: ['0 to 255', '-127 to 127', '-128 to 127', '-255 to 255'], a: 2, why: 'Half the 256 patterns are negative: -128 to 127.'},
        {q: 'Why do computers use two\'s complement?', o: ['The same adder handles negative numbers, so subtraction needs no extra circuit', 'It uses fewer bits than other methods', 'It is easier for people to read', 'It avoids overflow completely'], a: 0, why: 'Subtracting is just adding the negative, with the same circuit.'},
        {q: 'In two\'s complement, the leftmost bit being 1 means...', o: ['The number is odd', 'The number is negative', 'Overflow happened', 'The number is larger than 100'], a: 1, why: 'The top place is worth a negative amount, so a 1 there makes the value negative.'}
      ]}
    ],
    test: [
      {q: 'What is binary 10010 in decimal?', o: ['18', '20', '10', '34'], a: 0, why: '16 + 2 = 18.'},
      {q: 'What is decimal 200 in hex?', o: ['0xC8', '0x200', '0xC0', '0xD8'], a: 0, why: '200 = 12x16 + 8 = 0xC8.'},
      {q: 'How many bytes is 32 bits?', o: ['2', '4', '8', '32'], a: 1, why: '32 / 8 = 4.'},
      {q: 'In 8-bit two\'s complement, what is 11111110?', o: ['254', '-2', '-126', '-1'], a: 1, why: '-128 + 126 = -2. Or: flip to 00000001, add 1 = 2, so it is -2.'},
      {q: 'Which is NOT true about a bit?', o: ['It can be 0 or 1', 'It is stored as a voltage level', 'It can hold the digit 7', 'Eight make a byte'], a: 2, why: 'A bit holds only 0 or 1.'}
    ]},
  { n: 2, title: 'Logic gates', goal: 'Build an adder out of gates, starting from a single NAND.',
    lessons: [
    { id: 'w2l1', title: 'The transistor: a switch that flips switches', mins: 13,
      body: [
        {p: 'Last week a bit was "a switch". The switch inside a chip is a <b>transistor</b>. It has three connections. A voltage on one of them, the <b>gate</b>, decides whether current can flow between the other two. So one signal controls another signal: a switch flipped by electricity instead of a finger.'},
        {p: 'That one property is everything. Because a transistor\'s output can drive the gate of the next transistor, you can chain them: the result of one decision becomes the input of the next. Chains of these decisions are logic, and logic is computing.'},
        {h: 'How small?'},
        {p: 'The first transistor (Bell Labs, 1947) was about the size of your palm. A modern phone chip packs well over 10 billion of them onto a piece of silicon about the size of a fingernail, each one switching billions of times a second.'},
        {h: 'Two flavors'},
        {p: 'Chips use two kinds of transistor in pairs, called <b>CMOS</b>: one kind turns on when its gate is high, the other when its gate is low. Pairing them means that, when nothing is changing, almost no current flows. That is why your phone can sit for a day on a small battery.'},
        {p: 'You will not design with transistors directly in this course. You will treat a small group of them as one block, a <b>logic gate</b>, and build everything from gates. Engineers call this abstraction: hide the details once they work, and build on top.'},
        {w: 'transistor'},
        {note: 'Toggle the gate voltage and watch whether current flows through the switch to the lamp.'}
      ],
      quiz: [
        {q: 'What does the gate of a transistor do?', o: ['Stores a bit forever', 'Decides whether current flows between the other two connections', 'Adds two numbers', 'Converts light into voltage'], a: 1, why: 'A voltage on the gate switches the transistor on or off.'},
        {q: 'Why does it matter that one transistor can drive another?', o: ['It lets decisions chain together into logic', 'It makes chips cheaper to paint', 'It doubles the voltage', 'It is not important'], a: 0, why: 'Output of one feeding the input of the next is what makes logic, and computing, possible.'},
        {q: 'Why does CMOS use pairs of opposite transistors?', o: ['To use almost no power when nothing is switching', 'To make chips bigger', 'To store negative numbers', 'To count in hex'], a: 0, why: 'One of the pair is always off, so little current leaks when idle.'},
        {q: 'What is abstraction in engineering?', o: ['Hiding the details of a working part so you can build on top of it', 'Making a design vague on purpose', 'Removing all transistors', 'Drawing art'], a: 0, why: 'You treat a group of transistors as one gate and stop thinking about them.'},
        {q: 'Roughly how many transistors are in a modern phone chip?', o: ['Thousands', 'Millions', 'More than 10 billion', 'Exactly 1 trillion'], a: 2, why: 'Current phone chips have tens of billions.'}
      ]},
    { id: 'w2l2', title: 'AND, OR, NOT', mins: 15,
      body: [
        {p: 'A <b>logic gate</b> takes one or more bits in and gives one bit out by a fixed rule. The three basic gates:'},
        {ex: 'NOT  out = the opposite of the input\nAND  out = 1 only if A and B are both 1\nOR   out = 1 if A or B (or both) is 1'},
        {h: 'Truth tables'},
        {p: 'Because each input is only 0 or 1, you can describe any gate completely by listing every input combination. This list is a <b>truth table</b>. Two inputs means four rows.'},
        {ex: 'A B | AND OR\n0 0 |  0   0\n0 1 |  0   1\n1 0 |  0   1\n1 1 |  1   1'},
        {h: 'Real-world reading'},
        {p: 'AND is "all conditions must hold": a car starts only if the key is in AND the brake is pressed. OR is "any condition is enough": a room light turns on if switch 1 OR switch 2 is flipped. NOT flips meaning: "door is NOT locked".'},
        {p: 'Programmers use the same ideas every day: <code>if (loggedIn && isAdmin)</code> is an AND, <code>||</code> is an OR, <code>!</code> is a NOT.'},
        {w: 'gates'},
        {note: 'Pick a gate and toggle the inputs. Try to predict the output before you tap.'}
      ],
      quiz: [
        {q: 'AND with inputs 1 and 0 gives...', o: ['0', '1', '10', 'It depends'], a: 0, why: 'AND needs both inputs to be 1.'},
        {q: 'OR with inputs 0 and 0 gives...', o: ['0', '1', '00', 'Error'], a: 0, why: 'OR is 1 only if at least one input is 1.'},
        {q: 'How many rows does a truth table for a 3-input gate have?', o: ['3', '6', '8', '9'], a: 2, why: '2^3 = 8 input combinations.'},
        {q: 'NOT(1) is...', o: ['1', '0', '-1', '2'], a: 1, why: 'NOT flips the bit.'},
        {q: 'In code, if (a && b) is which gate?', o: ['OR', 'AND', 'NOT', 'XOR'], a: 1, why: '&& is logical AND.'}
      ]},
    { id: 'w2l3', title: 'NAND can build everything', mins: 15,
      body: [
        {p: '<b>NAND</b> means NOT-AND: it outputs the opposite of AND. It is 0 only when both inputs are 1, and 1 otherwise.'},
        {ex: 'A B | NAND\n0 0 |  1\n0 1 |  1\n1 0 |  1\n1 1 |  0'},
        {p: 'NAND has a surprising property: it is <b>universal</b>. Every other gate, and therefore an entire computer, can be built from NAND gates alone. This is the starting point of the famous Nand2Tetris course, which builds a working computer from nothing but NANDs.'},
        {h: 'The recipes'},
        {ex: 'NOT(A)    = NAND(A, A)\nAND(A,B)  = NOT(NAND(A,B))  = NAND(NAND(A,B), NAND(A,B))\nOR(A,B)   = NAND(NOT A, NOT B)  = NAND(NAND(A,A), NAND(B,B))'},
        {p: 'Check NOT: feed the same bit into both inputs. NAND(0,0) = 1 and NAND(1,1) = 0. That is exactly NOT.'},
        {p: 'The OR recipe uses a rule called <b>De Morgan\'s law</b>: "A or B" is the same as "not (not A and not B)". Said in words: it is not true that both are false.'},
        {p: 'NAND is also cheap in CMOS: it takes just 4 transistors, fewer than AND (which is a NAND plus a NOT). That is why real chip designers think in NANDs too.'},
        {w: 'nand'},
        {note: 'This circuit is OR made of three NANDs. Toggle A and B and check that it matches the OR truth table.'}
      ],
      quiz: [
        {q: 'NAND(1, 1) is...', o: ['1', '0', '11', 'undefined'], a: 1, why: 'AND(1,1) = 1, and NAND is the opposite: 0.'},
        {q: 'How do you make NOT from a NAND?', o: ['Connect both inputs to the same signal', 'Connect one input to 0', 'Use two NANDs in a row', 'You cannot'], a: 0, why: 'NAND(A, A) = NOT A.'},
        {q: 'What does "NAND is universal" mean?', o: ['NAND is the fastest gate', 'Any logic circuit can be built from NAND gates alone', 'NAND works in every country', 'NAND has no truth table'], a: 1, why: 'NOT, AND, OR, and so everything else, can be made from NANDs.'},
        {q: 'De Morgan\'s law says A OR B equals...', o: ['NOT(NOT A AND NOT B)', 'NOT A OR NOT B', 'A AND B', 'NOT(A AND B)'], a: 0, why: 'It is not true that both are false.'},
        {q: 'AND from NANDs is...', o: ['One NAND', 'A NAND followed by a NOT (a second NAND)', 'Three NANDs in parallel', 'Not possible'], a: 1, why: 'AND = NOT(NAND), and NOT is itself a NAND.'}
      ]},
    { id: 'w2l4', title: 'XOR and the half adder', mins: 15,
      body: [
        {p: '<b>XOR</b> (exclusive or) outputs 1 when its inputs are <b>different</b>, and 0 when they are the same.'},
        {ex: 'A B | XOR\n0 0 |  0\n0 1 |  1\n1 0 |  1\n1 1 |  0'},
        {p: 'Look back at one column of binary addition from week 1: 0+0=0, 0+1=1, 1+0=1, 1+1=0 carry 1. The written digit is exactly XOR. And the carry is 1 only when both bits are 1: exactly AND.'},
        {h: 'The half adder'},
        {ex: 'sum   = XOR(A, B)\ncarry = AND(A, B)'},
        {p: 'Two gates, and you have a circuit that adds two bits. It is called a <b>half adder</b> because it cannot accept a carry coming in from the column to its right. Tomorrow you fix that.'},
        {h: 'XOR elsewhere'},
        {p: 'XOR shows up all over computing. "Flip these bits" is XOR with a mask. Simple encryption XORs data with a key (XOR twice with the same key gives the original back). RAID storage uses XOR to rebuild a lost drive.'},
        {w: 'halfadder'},
        {note: 'Toggle A and B. The sum and carry lights show the two output bits: together they read as the binary answer of A + B.'}
      ],
      quiz: [
        {q: 'XOR(1, 1) is...', o: ['1', '0', '2', '11'], a: 1, why: 'XOR is 1 only when the inputs differ.'},
        {q: 'In a half adder, the carry output is which gate?', o: ['OR', 'XOR', 'AND', 'NAND'], a: 2, why: 'You only carry when both bits are 1.'},
        {q: 'In a half adder, the sum output is which gate?', o: ['XOR', 'AND', 'OR', 'NOT'], a: 0, why: '0+1 and 1+0 write 1; 1+1 writes 0.'},
        {q: 'Why is it called a HALF adder?', o: ['It only adds half the bits', 'It has no input for a carry from the previous column', 'It is half as fast', 'It needs half a NAND'], a: 1, why: 'A full adder also takes a carry in.'},
        {q: 'If you XOR a value with a key twice, you get...', o: ['Zero', 'The key', 'The original value', 'Random bits'], a: 2, why: 'XOR with the same key undoes itself.'}
      ]},
    { id: 'w2l5', title: 'The full adder', mins: 15,
      body: [
        {p: 'A <b>full adder</b> adds three bits: A, B and a carry coming in (Cin). It outputs a sum bit and a carry out (Cout). It is two half adders and an OR:'},
        {ex: 'first half adder:  s1 = XOR(A, B)     c1 = AND(A, B)\nsecond half adder: sum = XOR(s1, Cin) c2 = AND(s1, Cin)\ncarry out:         Cout = OR(c1, c2)'},
        {h: 'Chaining them'},
        {p: 'Put four full adders side by side and wire each one\'s Cout into the next one\'s Cin, and you can add two 4-bit numbers. Use 64 of them and you have the adder in a 64-bit CPU. This chain is called a <b>ripple-carry adder</b>, because the carry ripples from right to left, exactly like you did by hand in week 1.'},
        {p: 'Ripple carry is simple but slow: the leftmost bit has to wait for every carry before it. Real CPUs use smarter "carry-lookahead" adders that compute carries in parallel. The idea is the same; only the wiring is cleverer.'},
        {h: 'Where you are'},
        {p: 'In ten lessons you went from a switch to a circuit that does arithmetic, built only from NAND gates. Next week: making a computer <b>remember</b>. Adders forget their answer the moment the inputs change. Memory needs a loop.'},
        {w: 'adder'},
        {note: 'This is the 4-bit ripple-carry adder: four full adders in a row. Watch each column\'s carry feed the next.'}
      ],
      quiz: [
        {q: 'How many inputs does a full adder have?', o: ['2', '3', '4', '8'], a: 1, why: 'A, B and carry in.'},
        {q: 'A full adder with A=1, B=1, Cin=1 outputs...', o: ['sum 1, carry 1', 'sum 0, carry 1', 'sum 1, carry 0', 'sum 0, carry 0'], a: 0, why: '1+1+1 = 3 = binary 11.'},
        {q: 'How do you add two 8-bit numbers with full adders?', o: ['Chain 8 full adders, each carry out into the next carry in', 'Use one full adder 8 times faster', 'Use 8 half adders with no wiring', 'You need a different circuit'], a: 0, why: 'That is a ripple-carry adder.'},
        {q: 'Why is a ripple-carry adder slow?', o: ['Each bit waits for the carry from the bit before it', 'It uses too many NANDs', 'It runs on hex', 'It only adds even numbers'], a: 0, why: 'The carry travels through every column in turn.'},
        {q: 'What will the next week add?', o: ['Memory: circuits that remember', 'More adders', 'Color screens', 'Batteries'], a: 0, why: 'Adders forget; memory needs feedback loops.'}
      ]}
    ],
    test: [
      {q: 'Which gate outputs 1 only when its inputs differ?', o: ['AND', 'OR', 'XOR', 'NAND'], a: 2, why: 'XOR = exclusive or.'},
      {q: 'NAND(0, 1) is...', o: ['0', '1', '01', 'depends on the chip'], a: 1, why: 'NAND is 0 only when both inputs are 1.'},
      {q: 'How many full adders does a 16-bit ripple-carry adder need?', o: ['8', '16', '32', '4'], a: 1, why: 'One per bit.'},
      {q: 'What is OR built from NANDs?', o: ['NAND(NAND(A,A), NAND(B,B))', 'NAND(A,B)', 'NAND(NAND(A,B), NAND(A,B))', 'NAND(A, NOT B)'], a: 0, why: 'De Morgan: NOT(NOT A AND NOT B).'},
      {q: 'A half adder adds 1 + 1. Sum and carry are...', o: ['sum 0, carry 1', 'sum 1, carry 1', 'sum 1, carry 0', 'sum 2'], a: 0, why: '1 + 1 = binary 10.'}
    ]}
  ]
};
