// animator.js - Shared step-by-step animation engine

class AlgorithmAnimator {
  constructor(rendererCallback, onCompleteCallback) {
    this.rendererCallback = rendererCallback;
    this.onCompleteCallback = onCompleteCallback;
    this.generatorFunc = null;
    this.generatorArgs = [];
    this.generator = null;
    this.isPlaying = false;
    this.intervalId = null;
    this.speed = 1000; // ms per step
    this.history = []; // stores yielded states
    this.currentState = null;
  }

  setAlgorithm(generatorFunc, ...args) {
    this.generatorFunc = generatorFunc;
    this.generatorArgs = args;
    this.reset();
    // Do not auto-step in case initialization yields nothing immediately
  }

  setSpeed(ms) {
    this.speed = ms;
    if (this.isPlaying) {
      this.pause();
      this.play();
    }
  }

  play() {
    if (this.isPlaying) return;
    if (!this.generator) {
      this.generator = this.generatorFunc(...this.generatorArgs);
    }
    this.isPlaying = true;
    this.intervalId = setInterval(() => this.stepForward(), this.speed);
  }

  pause() {
    this.isPlaying = false;
    this.clearInterval();
  }

  stepForward() {
    if (!this.generator) {
      this.generator = this.generatorFunc(...this.generatorArgs);
    }
    
    const { value, done } = this.generator.next();
    
    if (done) {
      this.pause();
      if (this.onCompleteCallback && this.currentState) {
        this.onCompleteCallback(this.currentState);
      }
      return;
    }

    if (value) {
      // Create a deep copy of the state if possible, or assume algorithms yield immutable snapshots
      this.currentState = JSON.parse(JSON.stringify(value)); 
      this.history.push(this.currentState);
      if (this.rendererCallback) {
        this.rendererCallback(this.currentState);
      }
    }
  }

  stepBackward() {
    this.pause();
    if (this.history.length > 1) {
      this.history.pop(); // Remove current state
      this.currentState = this.history[this.history.length - 1]; // Peek at previous
      
      // We must reset the generator and fast forward to maintain iterator correctness
      // This is necessary because JS generators are strictly unidirectional
      this.generator = this.generatorFunc(...this.generatorArgs);
      for(let i=0; i < this.history.length; i++) {
         this.generator.next();
      }
      
      if (this.rendererCallback) {
        this.rendererCallback(this.currentState);
      }
    } else if (this.history.length === 1) {
      this.reset();
    }
  }

  reset() {
    this.pause();
    if (this.generatorFunc) {
      this.generator = this.generatorFunc(...this.generatorArgs);
    } else {
      this.generator = null;
    }
    this.history = [];
    this.currentState = null;
    if (this.rendererCallback) {
      this.rendererCallback(null);
    }
  }

  clearInterval() {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = AlgorithmAnimator;
} else {
  window.AlgorithmAnimator = AlgorithmAnimator;
}
