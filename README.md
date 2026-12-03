# Beacon 7: The Message That Never Arrived

CCST9077 Final Project by **YAN Weibo** (UID **3036480579**).

## Introduction

Beacon 7: The Message That Never Arrived is a browser-based visual novel that combines a detective story with several quantum physics concepts covered in CCST9077.

The story takes place at Beacon 7, a station cut off from the outside world due to a typhoon. A message that was supposed to be sent to Ema never arrives. Throughout the investigation and the tribunal, players need to collect evidence, check the station logs and make use of quantum physics to figure out what happened and identify contradictions in the statements made by different characters.

## How to Run

### Method 1: Play Online

[Play on GitHub Pages](https://vivowalker.github.io/CCST-9077-final-project/)

### Method 2: Run Locally

Open a terminal in the folder containing `index.html` and run the following command:

```
python3 -m http.server 8000
```

Then open [localhost:8000](http://localhost:8000/) in a browser. For Windows users, `python` can be used instead of `python3` depending on the Python installation.

### Game Controls

Click **Start Case** to start the game. Click the dialogue box or press **Space** or **Enter** to continue the dialogue.

During the tribunal, players can select a highlighted phrase and use **Press** to ask for more information or **Object!** to challenge a statement. Evidence and information about quantum physics collected throughout the investigation can be found in the **Handbook**.

Game progress and language settings are automatically saved in the browser.

## References

- CCST9077 Lecture 2, `L2_EntersTheQuantum.key.pdf`, pp. 45–51 and 53. No-cloning theorem and Wiesner's quantum money.
    
- CCST9077 Lecture 3, `L3_QuantumSpookiness.pdf`, pp. 38–48 and 61. Quantum entanglement and no-signalling.
    
- CCST9077 Lecture 4, `L4_WinningGames.key.pdf`, pp. 44–50 and 56. The CHSH game and its classical bound.
    
- CCST9077 Lecture 5, `L5_QuantumCrypto.pdf`, pp. 48–50. BB84 basis sifting and error checking.
    
- CCST9077 Lecture 8, `L8_Popular.pdf`, pp. 13–22 and 35. Schrödinger's cat and decoherence.
    
- Character illustrations and backgrounds are taken from _Magical Girl Witch Trials_ by Acacia and Re,AER and are used for this course project.
    

## AI usage

AI is used to improve the grammar of the project text, revise inaccurate wording in Conclusion, and build the main framework for the web game.
[Detailed AI usage and prompts](AI%20usage.md)

## Conclusion

### Lecture-related Concepts

#### BB84: Sifting and Error Checking

In BB84, both the sender and the receiver randomly choose their bases. After the transmission, they compare the bases they have chosen and only keep the bits with matching bases. In order to check whether the communication is secure, they compare a certain amount of the remaining bits to calculate the error rate. If the error rate exceeds a certain threshold, the key exchange will be aborted. However, since both eavesdropping and noise in the communication channel can cause errors, it is difficult to determine whether someone has intercepted the communication only based on the error rate.

**Lecture source:** Lecture 5, L5_QuantumCrypto.pdf, pp. 48–50

#### CHSH: The 75% Classical Bound

According to Lecture 4, the maximum expected winning rate of any local classical strategy in the CHSH game is 75%, while with the use of quantum entanglement, the winning rate can reach around 85%. However, it is still possible for a classical strategy to achieve a winning rate higher than 75% when the number of rounds is small. For example, if a player wins 8 out of 10 rounds, the winning rate will be 80%. With the increase in the number of rounds, the possibility of achieving a winning rate higher than 78% using a classical strategy becomes smaller and smaller.

In the game, I included the token ID and the denial record in the gate log, making it possible for players to identify which card was used and whether the door was opened. The 75% classical bound also explains why it is extremely unlikely for a classical practice card to pass the gate when a large number of rounds are played.

**Lecture source:** Lecture 4, L4_WinningGames.key.pdf, pp. 44–50, 56

#### Entanglement Cannot Signal Faster Than Light

Although quantum entanglement allows particles to have strong correlations even when they are far away from each other, it cannot be used as a way of transmitting information. The choice of measurement basis on one side will not change the local measurement statistics on the other side. Therefore, it is impossible to make use of quantum entanglement to send messages or remotely control an object faster than light.

**Lecture source:** Lecture 3, L3_QuantumSpookiness.pdf, pp. 38–48, 61

#### Schrödinger's Cat and Decoherence

In Schrödinger's cat experiment, a microscopic quantum event is connected to the state of a cat through a detector and a poison mechanism. However, in real life, macroscopic objects are constantly interacting with their surrounding environment, including air and thermal radiation, thus making quantum interference extremely difficult to observe. At the same time, decoherence itself cannot explain why only one specific outcome is observed, which is still part of the measurement problem.

I applied this concept to the design of the vault. Although the characters did not open the door until 20:08:30, the impact had already been recorded by the sensors inside the vault at 20:05:07. Therefore, what the characters did by opening the door was simply to discover what had already happened inside the vault.

**Lecture source:** Lecture 8, L8_Popular.pdf, pp. 13–22, 35

#### No-Cloning and Quantum Money

According to the no-cloning theorem, it is impossible to perfectly copy an arbitrary unknown quantum state. However, classical information can be copied without changing any of its original content.

Based on this difference, I designed two parts of the pass: the outer shell and the quantum seal inside it. Since the outer shell is just a normal physical object, it is possible for someone to exchange their shell with another person's. The quantum seal, on the other hand, is designed based on Wiesner's idea of quantum money. By checking multiple qubits using secret bases, the possibility of successfully making a fake quantum seal can be extremely small.

**Lecture source:** Lecture 2, L2_EntersTheQuantum.key.pdf, pp. 45–51, 53

### Fictional Elements and Simplifications

#### Quantum Seals and the Escape Pod

The design of the quantum seal was inspired by Wiesner's quantum money mentioned in Lecture 2. In order to make use of this concept in the story, I designed the quantum seals as small objects that can be carried by the characters in their pockets. Also, I designed the escape pod to count the number of valid seals instead of the actual number of people inside the pod. However, both of these designs are fictional. In real life, Wiesner's quantum money requires quantum memory and secret bases known to the bank, making it extremely difficult to develop a device as small and convenient as the quantum seal in the game.

#### The BB84 Terminal and the Six-row Sample

In real life, the implementation of BB84 requires equipment to send and receive photons, as well as an optical channel for transmission. Since the detailed implementation of such equipment is not the main focus of the game, I simplified the design of the terminal and the relay.

Also, in order to help players better understand how BB84 works, I included a sample containing only six rows, allowing players to go through the process of basis sifting by themselves. The rule that the terminal will keep the message locally if no key is generated is also a design I added to the game. It is not a necessary feature of BB84.

#### The Simplified Bell-gate Result

As mentioned in Lecture 4, in order to get a reliable result from the CHSH game, it is necessary to play the game many times. If the number of rounds is small, there is still a possibility for a classical strategy to achieve a winning rate higher than 78% by chance.

However, considering that the main purpose of this part of the game is to introduce the classical bound to players, I chose to directly show a result of 75.0% without providing the detailed results of each round or the corresponding error bars. Showing too much statistical information may make it more difficult for players to follow the investigation.

#### The Vibration Log and the Shell Tamper Log

Although environmental sensors and tamper detection systems are widely available in real life, the specific timestamps shown in the game, including 20:05:07, 20:05:31 and 20:05:50, are deliberately designed by me. The reason why I included these records is to provide enough information for players to figure out the order of events that happened that night, making it possible for them to reach the final conclusion based on the evidence provided in the game.

#### The Two-seat Escape Pod and the Tribunal

It is rather unrealistic for a detention facility to allow prisoners to decide who can get on an escape pod through voting, especially during an emergency. However, I included the two-seat escape pod and the three-vote rule in order to create conflicts between the characters. Also, I deliberately designed the Warden not to check the items inside each character's pockets, since otherwise the mystery could be solved before the investigation even starts.

#### The Timescale of Decoherence

Although decoherence in macroscopic systems happens extremely fast, it does not happen in literally zero time. In the game, I simplified this process by treating the environmental record as already established at the time of the impact. Since the exact time needed for decoherence is not essential to solving the case, I decided not to explain it in detail, making the timeline of the incident easier for players to understand.
