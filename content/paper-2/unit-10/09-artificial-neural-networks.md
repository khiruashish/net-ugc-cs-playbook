# Artificial neural networks

Simple units that learn from examples: perceptron, layers, supervised and unsupervised learning

## Start

### The idea in one minute

A child sees many cats and dogs and one day tells them apart without a rule. A neural network learns so too: from examples, by changing the strength of its connections.

### Words you need first

| Word | Meaning |
|---|---|
| **Neuron** | a small calculating unit |
| **Weight** | strength of a connection |
| **Bias** | shifts the limit |
| **Activation** | turns the sum into an output |
| **Epoch** | one pass through all examples |
| **Learning rate** | size of the steps |

### The whole picture

```mermaid
flowchart LR
X1((x1)) -->|w1| S((sum))
X2((x2)) -->|w2| S
B((bias)) --> S
S --> F[activation] --> Y((output))
```

### What a neural network is

Many simple units joined in layers. Each multiplies its inputs by weights, adds, and passes on a result.

**Advantages**

- Learns from examples
- Tolerates noise
- Runs in parallel

**Disadvantages and limits**

- Needs much data and power
- Hard to explain

**Where it is used**

- Pictures, speech, translation, forecasts

### Supervised learning

With a teacher: every example has the right answer.

**Disadvantages and limits**

- Labels cost work

**Where it is used**

- Recognising letters, prices

### Unsupervised learning

Without answers: finds groups by itself.

**Where it is used**

- Customer groups, compressing data

### Reinforcement learning

By reward and punishment, like training a dog.

**Disadvantages and limits**

- Many trials; reward may come late

**Where it is used**

- Games, robots

### Single perceptron: the basics

One unit that divides with a straight line.

**Example:** Weights 1 and 1, limit 1.5: gives AND. Limit 0.5: gives OR.

**Advantages**

- Simple; surely learns if a line exists

**Disadvantages and limits**

- Cannot learn XOR

### Multi-layer perceptron

Hidden layers between input and output, trained by backpropagation: compare, send the error back, correct the weights.

```mermaid
flowchart LR
A((x1)) --> H1((h1))
A --> H2((h2))
B((x2)) --> H1
B --> H2
H1 --> O((output))
H2 --> O
```

**Advantages**

- Can learn nearly every relation

**Disadvantages and limits**

- May get stuck
- May learn by heart (overfitting)

### Self-organising map

Similar inputs move to neighbouring places on a map; the winner and its neighbours learn.

**Picture it:** Guests at a party slowly stand near people like themselves.

**Where it is used**

- Showing complicated data on a flat map

### Hopfield network: the basics

Every unit is joined to every other. It stores patterns and completes a damaged one.

**Picture it:** You hear three notes and remember the whole song.

**Disadvantages and limits**

- **Stores few patterns:** about 0.14 × number of units

## Lesson

### First walk-through

An **artificial neural network (ANN)** is inspired by brain cells. It is made of simple units that learn from examples.

```mermaid
flowchart TD
  N0["Inputs"] --> N1
  N1["Weights"] --> N2
  N2["Sum"] --> N3
  N3["Activation"] --> N4
  N4["Output"] --> N5
  N5["Compare with the target"] --> N6
  N6["Change the weights"] --> N0
```

**One neuron:** multiply each input by a **weight** (importance), add them and a **bias**, then pass through an **activation function**.

**Worked example.** Inputs 1 and 0, weights 0.6 and 0.4, bias −0.5: total = 0.6 − 0.5 = 0.1. A step function gives 1, because 0.1 is above 0.

**Activation functions:** **step** (0 or 1), **sigmoid** 1/(1 + e⁻ˣ) (between 0 and 1), **tanh** (−1 to 1), **ReLU** (0 for negatives, otherwise x).

**Perceptron:** a single neuron. It can learn AND and OR, but **not XOR**, because one straight line cannot separate XOR's answers (it is not **linearly separable**).

**Worked example.** Perceptron rule: new w = old w + η × (target − output) × input. With w = 0.3, η = 0.1, target 1, output 0, input 1: new w = 0.4.

**Multilayer network:** input layer, **hidden** layers, output layer. It can learn XOR. It is trained by **backpropagation**: find the error at the output, send it backwards, and adjust the weights by **gradient descent**.

**Worked example.** Layers of 3, 4 and 2: weights = 3 × 4 + 4 × 2 = 20, biases = 4 + 2 = 6, total 26.

**Ways of learning:**

- **Supervised:** examples with answers.
- **Unsupervised:** no answers; find groups. **Kohonen's self-organising map**, competitive learning.
- **Reinforcement:** rewards and penalties.

**Hebbian learning:** units that fire together strengthen their link.

**Network kinds:** **feedforward**, **recurrent** (has loops and memory), **Hopfield** (stores patterns; symmetric weights), **CNN** (pictures).

**Overfitting:** learns the examples by heart and does badly on new ones. Use more data, stop early, or simplify the network.

**Exam tip.** A Hopfield network of n units reliably stores about 0.138 n patterns.

**Quick check.** Can a single-layer perceptron learn XOR?

<details>
<summary>Show the answer</summary>

No. It needs a hidden layer.

</details>

### Learning AND with a perceptron, worked

Output 1 if w₁x₁ + w₂x₂ + b > 0. Try w₁ = w₂ = 1 and b = −1.5.

| x₁ | x₂ | Sum | Output |
|---|---|---|---|
| 0 | 0 | −1.5 | 0 |
| 0 | 1 | −0.5 | 0 |
| 1 | 0 | −0.5 | 0 |
| 1 | 1 | 0.5 | 1 |

For **OR** use b = −0.5. The **perceptron convergence theorem:** if a straight line can separate the classes, the learning rule finds one in a finite number of steps.

### Why XOR needs a hidden layer

Plot the four points: (0,1) and (1,0) are "1"; (0,0) and (1,1) are "0". They lie on opposite corners, so no single line separates them.

```mermaid
flowchart LR
  X1[x1] --> H1[OR]
  X2[x2] --> H1
  X1 --> H2[NAND]
  X2 --> H2
  H1 --> O[AND] --> Y[XOR]
  H2 --> O
```

Two hidden units draw two lines, and the output takes the area between them.

### What networks can learn; learning from rewards

**Universal approximation theorem:** a network with one hidden layer and enough neurons can come as close as you like to any **continuous** function on a closed range.

**Learning from rewards:**

| Method | Needs a model? | Idea |
|---|---|---|
| Adaptive dynamic programming | Learns one | Then solves the Markov decision process |
| Temporal difference | No | Corrects values after each step |
| Q-learning | No | Learns the value of each action |

**Gradient descent:** new weight = old weight − rate × slope of the error. The minus sign walks **downhill**.

**Worked example.** A linear neuron with factor 2, inputs 1, 3, weights 4, 5: 2 × (4 + 15) = 38.

**Expert systems:** diagnosis. **NLP:** text summaries. **Computer vision:** images.

### Backpropagation, one step worked

One neuron, sigmoid. Input x = 1, weight w = 0.5, bias 0, target 1, rate η = 1.

1. **Forward:** z = 0.5, y = 1/(1 + e^(−0.5)) ≈ 0.622.
2. **Error term:** δ = (t − y) × y(1 − y) = 0.378 × 0.235 ≈ 0.089.
3. **Update:** w = 0.5 + 1 × 0.089 × 1 = **0.589**. The next output is nearer to 1.

For a hidden unit, δ = y(1 − y) × the sum of (δ of the next layer × weight).

**Learning rate:** too large jumps about; too small is slow. **Momentum** adds part of the last step. **Vanishing gradient:** in deep sigmoid networks the error fades; ReLU helps.

### Training in order, sigmoid slope and rewards

**One training round:** set weights (once) → forward pass → measure the loss → backpropagate → update weights.

**Sigmoid:** if y = 1/(1 + e⁻ˣ), its slope is **y(1 − y)**. Example: y = 0.5: 0.25, the largest possible.

**Threshold unit:** = inputs 1, 0.5, weights 0.6, 0.8, bias 0.2: net = 0.6 + 0.4 + 0.2 = 1.2. With threshold 1 the output is 1.

**Reinforcement learning** is usually described as a **Markov decision process**: states, actions, chances of moving, rewards. The next state depends only on the present one.

**Supervised** learning uses labelled data; **unsupervised** needs **no** labels and is used for exploring and summarising data.

### Supervised, unsupervised and reinforcement learning

| | Supervised | Unsupervised | Reinforcement |
|---|---|---|---|
| Given | Input + answer | Input only | Reward or penalty |
| Like | A teacher | Sorting coins without names | Training a dog |
| Used for | Spam, prices | Customer groups | Games, robots |
| Methods | Perceptron, backpropagation | k-means, SOM, Hebb | Q-learning |

**Q-learning, worked:** new Q = Q + α(reward + γ × best next Q − Q). Example: Q = 2, α = 0.5, reward 1, γ = 0.9, best next 4: 2 + 0.5 × (1 + 3.6 − 2) = **3.3**.

**Explore or exploit?** Try something new, or use what works? ε-greedy does a random action with a small chance ε.

### Net input and networks by learning type

**Worked example.** Inputs 0.5, 0.2, 0.8, weights 0.4, −0.5, 0.1, bias 0.3: net = 0.20 − 0.10 + 0.08 + 0.3 = **0.48**.

| Network | Learning |
|---|---|
| Perceptron, Adaline, backpropagation | Supervised |
| Radial basis function (RBF) | Mostly supervised; centres may be found by clustering |
| Kohonen map, ART | Unsupervised |
| Hopfield, associative memory | Weights fixed by the stored patterns |

**RBF units** answer strongly near their centre and weakly far away: e^(−distance²/2σ²).

### Learning rules

| Rule | Change of w | Type |
|---|---|---|
| Hebb | η × x × y | Unsupervised |
| Perceptron | η × (t − y) × x | Supervised |
| Delta (Widrow-Hoff, LMS) | η × (t − net) × x | Supervised |
| Competitive | η × (x − w), winner only | Unsupervised |

### Self-organising maps, worked

A **Kohonen map** puts similar inputs near each other on a grid, with no teacher.

1. Find the unit whose weights are nearest to the input: the **winner**.
2. Move the winner and its neighbours a little towards the input.
3. Slowly make the neighbourhood and the rate smaller.

**Worked example.** Input (1, 0). Weights A (0.8, 0.2), B (0.3, 0.9). Squared distances: A 0.08, B 1.30. A wins. With η = 0.5, A becomes (0.9, 0.1).

### Hopfield network, worked

All units are joined to all others, with **equal weights both ways** and none to themselves. It remembers patterns and repairs damaged ones (**associative memory**).

**Worked example.** Store P = (1, −1, 1). Weight wᵢⱼ = pᵢpⱼ: w₁₂ = −1, w₁₃ = 1, w₂₃ = −1. Give a damaged (1, 1, 1). Unit 2: −1 × 1 + −1 × 1 = −2, so it becomes −1. Result (1, −1, 1): repaired.

Each change lowers the **energy**, so with one-at-a-time updates it always settles. It may settle in a false memory (**spurious state**).

### Deep networks in brief

**CNN:** small filters slide over a picture. Output size = (n − f + 2p)/s + 1. Example: Picture 32, filter 5, padding 0, step 1: 28. **RNN and LSTM:** remember earlier words. **Transformers:** attention, used in modern chatbots.

**Overfitting cures:** more data, **dropout**, early stopping, smaller weights (**regularisation**). Keep three data sets: training, validation, test.

## Examples

### Output of one neuron

First the weighted sum with the bias, then the activation function.

**1.** A neuron has inputs 0, 3, 3, weights −0.4, 0.3, −0.6 and bias −0.5. Find its output with the tanh function.

<details><summary>Show the working</summary>

- Net input = 0×(−0.4) + 3×0.3 + 3×(−0.6) + (−0.5) = −1.4
- tanh(−1.4)
- **−0.885**

</details>

**2.** A neuron has inputs 1, 0, weights 0.9, −0.9 and bias −0.4. Find its output with the sigmoid function.

<details><summary>Show the working</summary>

- Net input = 1×0.9 + 0×(−0.9) + (−0.4) = 0.5
- 1 ÷ (1 + e^(−0.5))
- **0.622**

</details>

**3.** A neuron has inputs 2, 3, 3, weights −1, −0.8, −0.2 and bias 0.7. Find its output with the step function.

<details><summary>Show the working</summary>

- Net input = 2×(−1) + 3×(−0.8) + 3×(−0.2) + 0.7 = −4.3
- 1 if the net input is 0 or more, otherwise 0
- **0**

</details>

**4.** A neuron has inputs 1, 2, weights 0.6, −0.1 and bias −0.4. Find its output with the ReLU function.

<details><summary>Show the working</summary>

- Net input = 1×0.6 + 2×(−0.1) + (−0.4) = 0
- The larger of 0 and 0
- **0**

</details>

**5.** A neuron has inputs 3, 0, 2, weights 0.8, 1, 0.2 and bias −0.8. Find its output with the step function.

<details><summary>Show the working</summary>

- Net input = 3×0.8 + 0×1 + 2×0.2 + (−0.8) = 2
- 1 if the net input is 0 or more, otherwise 0
- **1**

</details>

**6.** A neuron has inputs 1, 2, weights 0.8, 0.8 and bias −0.6. Find its output with the step function.

<details><summary>Show the working</summary>

- Net input = 1×0.8 + 2×0.8 + (−0.6) = 1.8
- 1 if the net input is 0 or more, otherwise 0
- **1**

</details>

**7.** A neuron has inputs 3, 0, 1, weights 0.1, −0.3, 1 and bias 0.3. Find its output with the sigmoid function.

<details><summary>Show the working</summary>

- Net input = 3×0.1 + 0×(−0.3) + 1×1 + 0.3 = 1.6
- 1 ÷ (1 + e^(−1.6))
- **0.832**

</details>

**8.** A neuron has inputs 3, 3, 1, weights 0.3, 0.5, −0.1 and bias −0.4. Find its output with the sigmoid function.

<details><summary>Show the working</summary>

- Net input = 3×0.3 + 3×0.5 + 1×(−0.1) + (−0.4) = 1.9
- 1 ÷ (1 + e^(−1.9))
- **0.87**

</details>

**9.** A neuron has inputs 3, 3, 3, weights −0.6, −0.3, 0.5 and bias −0.9. Find its output with the tanh function.

<details><summary>Show the working</summary>

- Net input = 3×(−0.6) + 3×(−0.3) + 3×0.5 + (−0.9) = −2.1
- tanh(−2.1)
- **−0.97**

</details>

**10.** A neuron has inputs 2, 3, 0, weights 0, 0.1, −1 and bias 0. Find its output with the tanh function.

<details><summary>Show the working</summary>

- Net input = 2×0 + 3×0.1 + 0×(−1) + 0 = 0.3
- tanh(0.3)
- **0.291**

</details>

**11.** A neuron has inputs 2, 0, weights −0.8, 0.5 and bias −0.9. Find its output with the tanh function.

<details><summary>Show the working</summary>

- Net input = 2×(−0.8) + 0×0.5 + (−0.9) = −2.5
- tanh(−2.5)
- **−0.987**

</details>

**12.** A neuron has inputs 3, 0, weights 0.3, 0.2 and bias 0.7. Find its output with the ReLU function.

<details><summary>Show the working</summary>

- Net input = 3×0.3 + 0×0.2 + 0.7 = 1.6
- The larger of 0 and 1.6
- **1.6**

</details>

**13.** A neuron has inputs 1, 3, weights −0.7, 1 and bias 0.1. Find its output with the tanh function.

<details><summary>Show the working</summary>

- Net input = 1×(−0.7) + 3×1 + 0.1 = 2.4
- tanh(2.4)
- **0.984**

</details>

**14.** A neuron has inputs 0, 3, weights −0.8, −1 and bias −0.7. Find its output with the sigmoid function.

<details><summary>Show the working</summary>

- Net input = 0×(−0.8) + 3×(−1) + (−0.7) = −3.7
- 1 ÷ (1 + e^(3.7))
- **0.024**

</details>

**15.** A neuron has inputs 0, 3, 3, weights 0.1, 0.8, 0.6 and bias −0.3. Find its output with the tanh function.

<details><summary>Show the working</summary>

- Net input = 0×0.1 + 3×0.8 + 3×0.6 + (−0.3) = 3.9
- tanh(3.9)
- **0.999**

</details>

**16.** A neuron has inputs 0, 3, weights −0.7, 0.4 and bias −0.2. Find its output with the tanh function.

<details><summary>Show the working</summary>

- Net input = 0×(−0.7) + 3×0.4 + (−0.2) = 1
- tanh(1)
- **0.762**

</details>

**17.** A neuron has inputs 2, 2, weights 0.7, −0.5 and bias 0.8. Find its output with the tanh function.

<details><summary>Show the working</summary>

- Net input = 2×0.7 + 2×(−0.5) + 0.8 = 1.2
- tanh(1.2)
- **0.834**

</details>

**18.** A neuron has inputs 1, 3, weights −0.3, 0 and bias −0.8. Find its output with the tanh function.

<details><summary>Show the working</summary>

- Net input = 1×(−0.3) + 3×0 + (−0.8) = −1.1
- tanh(−1.1)
- **−0.8**

</details>

**19.** A neuron has inputs 3, 3, 3, weights −0.9, −0.4, −0.3 and bias −0.8. Find its output with the sigmoid function.

<details><summary>Show the working</summary>

- Net input = 3×(−0.9) + 3×(−0.4) + 3×(−0.3) + (−0.8) = −5.6
- 1 ÷ (1 + e^(5.6))
- **0.004**

</details>

**20.** A neuron has inputs 0, 0, 3, weights −0.4, 0.1, 0.6 and bias 0.5. Find its output with the tanh function.

<details><summary>Show the working</summary>

- Net input = 0×(−0.4) + 0×0.1 + 3×0.6 + 0.5 = 2.3
- tanh(2.3)
- **0.98**

</details>

### One perceptron learning step

New weight = old weight + rate × error × input.

**1.** A perceptron has weights 0.2, 0.6 and bias 0.2. Input 2, 1 should give 0. The learning rate is 1. Find the new weights and bias.

<details><summary>Show the working</summary>

- Net input = 1.2, so output = 1 (step at 0)
- Error = target − output = 0 − 1 = −1
- Change = rate × error × input: −2, −1; bias −1
- **Weights −1.8, −0.4, bias −0.8**

</details>

**2.** A perceptron has weights 0.9, −1 and bias 0.5. Input 1, 0 should give 0. The learning rate is 1. Find the new weights and bias.

<details><summary>Show the working</summary>

- Net input = 1.4, so output = 1 (step at 0)
- Error = target − output = 0 − 1 = −1
- Change = rate × error × input: −1, 0; bias −1
- **Weights −0.1, −1, bias −0.5**

</details>

**3.** A perceptron has weights 0, −0.3 and bias −0.2. Input 0, 1 should give 1. The learning rate is 0.5. Find the new weights and bias.

<details><summary>Show the working</summary>

- Net input = −0.5, so output = 0 (step at 0)
- Error = target − output = 1 − 0 = 1
- Change = rate × error × input: 0, 0.5; bias 0.5
- **Weights 0, 0.2, bias 0.3**

</details>

**4.** A perceptron has weights 0.6, −0.8 and bias −0.3. Input 2, 2 should give 1. The learning rate is 0.1. Find the new weights and bias.

<details><summary>Show the working</summary>

- Net input = −0.7, so output = 0 (step at 0)
- Error = target − output = 1 − 0 = 1
- Change = rate × error × input: 0.2, 0.2; bias 0.1
- **Weights 0.8, −0.6, bias −0.2**

</details>

**5.** A perceptron has weights −0.7, 0.1 and bias 0.5. Input 0, 1 should give 0. The learning rate is 0.1. Find the new weights and bias.

<details><summary>Show the working</summary>

- Net input = 0.6, so output = 1 (step at 0)
- Error = target − output = 0 − 1 = −1
- Change = rate × error × input: 0, −0.1; bias −0.1
- **Weights −0.7, 0, bias 0.4**

</details>

**6.** A perceptron has weights 0.2, −0.7 and bias −0.4. Input 2, 1 should give 1. The learning rate is 0.2. Find the new weights and bias.

<details><summary>Show the working</summary>

- Net input = −0.7, so output = 0 (step at 0)
- Error = target − output = 1 − 0 = 1
- Change = rate × error × input: 0.4, 0.2; bias 0.2
- **Weights 0.6, −0.5, bias −0.2**

</details>

**7.** A perceptron has weights −1, 0.5 and bias 0. Input 1, 2 should give 0. The learning rate is 1. Find the new weights and bias.

<details><summary>Show the working</summary>

- Net input = 0, so output = 1 (step at 0)
- Error = target − output = 0 − 1 = −1
- Change = rate × error × input: −1, −2; bias −1
- **Weights −2, −1.5, bias −1**

</details>

**8.** A perceptron has weights 0.2, 0.7 and bias 0.2. Input 0, 1 should give 0. The learning rate is 0.5. Find the new weights and bias.

<details><summary>Show the working</summary>

- Net input = 0.9, so output = 1 (step at 0)
- Error = target − output = 0 − 1 = −1
- Change = rate × error × input: 0, −0.5; bias −0.5
- **Weights 0.2, 0.2, bias −0.3**

</details>

**9.** A perceptron has weights 0, −0.1 and bias 0.3. Input 1, 1 should give 1. The learning rate is 0.2. Find the new weights and bias.

<details><summary>Show the working</summary>

- Net input = 0.2, so output = 1 (step at 0)
- Error = target − output = 1 − 1 = 0
- Change = rate × error × input: 0, 0; bias 0
- **Weights 0, −0.1, bias 0.3** (nothing changes when the answer is right)

</details>

**10.** A perceptron has weights 0.1, 0 and bias 0.5. Input 1, 2 should give 0. The learning rate is 0.2. Find the new weights and bias.

<details><summary>Show the working</summary>

- Net input = 0.6, so output = 1 (step at 0)
- Error = target − output = 0 − 1 = −1
- Change = rate × error × input: −0.2, −0.4; bias −0.2
- **Weights −0.1, −0.4, bias 0.3**

</details>

**11.** A perceptron has weights 1, 0 and bias 0.1. Input 2, 1 should give 1. The learning rate is 1. Find the new weights and bias.

<details><summary>Show the working</summary>

- Net input = 2.1, so output = 1 (step at 0)
- Error = target − output = 1 − 1 = 0
- Change = rate × error × input: 0, 0; bias 0
- **Weights 1, 0, bias 0.1** (nothing changes when the answer is right)

</details>

**12.** A perceptron has weights −0.2, −0.8 and bias −0.1. Input 1, 0 should give 1. The learning rate is 0.1. Find the new weights and bias.

<details><summary>Show the working</summary>

- Net input = −0.3, so output = 0 (step at 0)
- Error = target − output = 1 − 0 = 1
- Change = rate × error × input: 0.1, 0; bias 0.1
- **Weights −0.1, −0.8, bias 0**

</details>

**13.** A perceptron has weights −0.8, −0.3 and bias −0.5. Input 1, 0 should give 1. The learning rate is 0.1. Find the new weights and bias.

<details><summary>Show the working</summary>

- Net input = −1.3, so output = 0 (step at 0)
- Error = target − output = 1 − 0 = 1
- Change = rate × error × input: 0.1, 0; bias 0.1
- **Weights −0.7, −0.3, bias −0.4**

</details>

**14.** A perceptron has weights −0.3, 0.6 and bias 0.1. Input 1, 1 should give 0. The learning rate is 1. Find the new weights and bias.

<details><summary>Show the working</summary>

- Net input = 0.4, so output = 1 (step at 0)
- Error = target − output = 0 − 1 = −1
- Change = rate × error × input: −1, −1; bias −1
- **Weights −1.3, −0.4, bias −0.9**

</details>

**15.** A perceptron has weights 0.2, 0.4 and bias 0.3. Input 2, 0 should give 0. The learning rate is 0.5. Find the new weights and bias.

<details><summary>Show the working</summary>

- Net input = 0.7, so output = 1 (step at 0)
- Error = target − output = 0 − 1 = −1
- Change = rate × error × input: −1, 0; bias −0.5
- **Weights −0.8, 0.4, bias −0.2**

</details>

**16.** A perceptron has weights 0.9, 0.5 and bias 0.1. Input 2, 1 should give 0. The learning rate is 0.5. Find the new weights and bias.

<details><summary>Show the working</summary>

- Net input = 2.4, so output = 1 (step at 0)
- Error = target − output = 0 − 1 = −1
- Change = rate × error × input: −1, −0.5; bias −0.5
- **Weights −0.1, 0, bias −0.4**

</details>

**17.** A perceptron has weights −0.9, 0.2 and bias 0.3. Input 1, 1 should give 1. The learning rate is 0.2. Find the new weights and bias.

<details><summary>Show the working</summary>

- Net input = −0.4, so output = 0 (step at 0)
- Error = target − output = 1 − 0 = 1
- Change = rate × error × input: 0.2, 0.2; bias 0.2
- **Weights −0.7, 0.4, bias 0.5**

</details>

**18.** A perceptron has weights −0.9, −0.2 and bias −0.5. Input 1, 2 should give 1. The learning rate is 0.5. Find the new weights and bias.

<details><summary>Show the working</summary>

- Net input = −1.8, so output = 0 (step at 0)
- Error = target − output = 1 − 0 = 1
- Change = rate × error × input: 0.5, 1; bias 0.5
- **Weights −0.4, 0.8, bias 0**

</details>

**19.** A perceptron has weights 0.4, 0 and bias 0.3. Input 0, 1 should give 0. The learning rate is 0.5. Find the new weights and bias.

<details><summary>Show the working</summary>

- Net input = 0.3, so output = 1 (step at 0)
- Error = target − output = 0 − 1 = −1
- Change = rate × error × input: 0, −0.5; bias −0.5
- **Weights 0.4, −0.5, bias −0.2**

</details>

**20.** A perceptron has weights −0.7, 0.3 and bias 0. Input 1, 2 should give 1. The learning rate is 0.1. Find the new weights and bias.

<details><summary>Show the working</summary>

- Net input = −0.1, so output = 0 (step at 0)
- Error = target − output = 1 − 0 = 1
- Change = rate × error × input: 0.1, 0.2; bias 0.1
- **Weights −0.6, 0.5, bias 0.1**

</details>

## Remember

### The artificial neuron

**Start here.** You decide to go to a film. The story matters a lot, the price a little. Add the points; if they pass a limit, you go. A neuron does the same.

> y = f(w₁x₁ + w₂x₂ + … + b)

```mermaid
flowchart LR
  X1[x₁] -->|w₁| S((Σ + b))
  X2[x₂] -->|w₂| S
  S --> F["f"] --> Y[y]
```

The *weights* show importance. The *bias* moves the limit.

| Activation | Formula | Range |
|---|---|---|
| Step | 1 if s ≥ 0, else 0 | {0, 1} |
| Sigmoid | 1/(1 + e⁻ˢ), slope y(1 − y) | (0, 1) |
| tanh | – | (−1, 1) |
| **ReLU** | max(0, s) | [0, ∞) |
| Softmax | eˢⁱ/Σeˢʲ | Probabilities, sum 1 |

Without a *non-linear* function, many layers are no better than one.

### Three ways to learn

| | Supervised | Unsupervised | Reinforcement |
|---|---|---|---|
| Gets | Examples **with answers** | Examples only | **Rewards** |
| Like | A teacher | Sorting mixed buttons | Training a dog |
| Tasks | Classification, regression | Clustering | Games, robots |
| Example | Perceptron, backpropagation | SOM, k-means | Q-learning |

**Q-learning:** Q(s, a) ← Q(s, a) + α[r + γ max Q(s′, a′) − Q(s, a)]. γ says how much the future counts.

**Rules:** *Hebb* ("fire together, wire together": Δw = ηxy); *perceptron*; *delta* (Widrow-Hoff); *competitive* (the winner learns).

### Single perceptron

**Learning rule:** w ← w + η(t − y)x, where t is the target.

**Worked example: AND.** Weights w₁ = w₂ = 1, bias −1.5:

| x₁ x₂ | Sum | Output |
|---|---|---|
| 0 0 | −1.5 | 0 |
| 0 1 | −0.5 | 0 |
| 1 0 | −0.5 | 0 |
| 1 1 | 0.5 | **1** |

For OR use the bias −0.5.

**One learning step.** w = (0, 0), b = 0, η = 1, input (0, 1), target 0. The sum is 0, so y = 1 and the error is −1. New w = (0, −1), b = −1.

**Limit.** A perceptron draws **one straight line**. AND and OR can be separated so; **XOR cannot** (Minsky and Papert, 1969).

![AND can be separated by one line, XOR cannot](/assets/diagrams/and-xor.svg)

**Convergence theorem:** if the classes *can* be separated by a line, the rule finds one in a finite number of steps.

Of the 16 functions of two inputs, **14** can be separated; XOR and XNOR cannot.

### Multilayer perceptron

Hidden layers join several lines. XOR = (x₁ OR x₂) AND NOT (x₁ AND x₂): two hidden neurons are enough.

```mermaid
flowchart LR
  A[x₁] --> H1((OR))
  A --> H2((AND))
  B[x₂] --> H1
  B --> H2
  H1 -->|1| O((out))
  H2 -->|−1| O
```

**Counting weights.** Layers 4–5–3 with bias: (4 + 1) × 5 + (5 + 1) × 3 = 25 + 18 = **43**.

#### Backpropagation

1. **Forward:** calculate the output.
2. **Error:** E = ½Σ(t − y)².
3. **Backward:** use the *chain rule* to find how much each weight is to blame.
4. **Update:** w ← w − η ∂E/∂w.

For a sigmoid output: δ = (t − y)·y(1 − y). For a hidden neuron: δ = y(1 − y)·Σ(δ of the next layer × weight). Then Δw = ηδx.

*Example.* t = 1, y = 0.8: δ = 0.2 × 0.8 × 0.2 = **0.032**.

| Problem | Help |
|---|---|
| Local minimum, slow | Momentum, Adam |
| Learning rate too large / small | Jumps about / very slow |
| **Vanishing gradient** (sigmoid slope ≤ 0.25) | ReLU, skip connections |
| Overfitting | More data, dropout, early stopping, regularisation |

**Universal approximation:** one hidden layer with enough neurons can come near any continuous function. It does not say how to find the weights.

**Epoch** = one pass over all data. *Batch*, *mini-batch* and *stochastic* descent update after all, some, or one example.

### Self-organising map (Kohonen)

**Start here.** Put many fruits on a table so that similar ones lie close together. Nobody tells you the names. A SOM does this: it draws high-dimensional data on a flat map and keeps neighbours together (*topology preserving*).

1. Show an input x.
2. Find the **best matching unit**: the neuron whose weights are nearest.
3. Move it **and its neighbours** towards x: w ← w + η·h·(x − w).
4. Make η and the neighbourhood smaller with time.

*Example.* x = (1, 0), winner w = (0.6, 0.4), η = 0.5: new w = **(0.8, 0.2)**.

It is *unsupervised* and *competitive*. **LVQ** is a supervised relative.

### Hopfield network

**Start here.** You hear three notes and remember the whole song. A Hopfield network is such an *associative memory*: from a damaged pattern it finds the stored one.

- One layer; each neuron is connected with all others.
- **Symmetric** weights: wᵢⱼ = wⱼᵢ. **No self-connection:** wᵢᵢ = 0.
- Values +1 and −1. Weights are set at once by Hebb's rule: W = Σ x xᵀ, with a zero diagonal.

**Worked example.** Store (1, −1, 1):

| W | | |
|---|---|---|
| 0 | −1 | 1 |
| −1 | 0 | −1 |
| 1 | −1 | 0 |

Show the damaged (1, 1, 1). Update neuron 2: −1 × 1 + (−1) × 1 = −2, so it becomes −1. The result is **(1, −1, 1)**.

**Energy** E = −½ΣΣwᵢⱼxᵢxⱼ never increases with one-at-a-time updates, so it always settles. It may settle in a false (*spurious*) memory. The opposite pattern (−1, 1, −1) is also stored.

**Capacity** ≈ **0.138 n**: 100 neurons keep about 14 patterns.

| | Perceptron, MLP | SOM | Hopfield |
|---|---|---|---|
| Connections | Forward only | Input to map | **Feedback** |
| Learning | Supervised | Unsupervised | Set by formula |
| Use | Classify | Cluster, show | Recall, optimise |

**Expert note: deep learning.** *Convolutional* networks share weights over an image; output size = (n − f + 2p)/s + 1. *Recurrent* networks and LSTM handle sequences. *Transformers* use attention and are the base of large language models. *Generative adversarial* networks train a forger against a detective.

## Recall

**How many weights, with bias, has a 3–4–2 network?**

**26**. 16 + 10.

---

**Which gate cannot be made with one perceptron: NAND, NOR or XNOR?**

**XNOR**.

---

**How many patterns can a Hopfield network of 200 neurons keep (about)?**

About **28**.

---

**A 32 × 32 image, 5 × 5 filter, no padding, stride 1. What is the output size?**

**28 × 28**.
