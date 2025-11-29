class ActionProvider {
  createChatBotMessage: any;
  setState: any;

  constructor(
    createChatBotMessage: any,
    setStateFunc: any,
    createClientMessage: any,
    stateRef: any,
    createCustomMessage: any,
    ...rest: any[]
  ) {
    this.createChatBotMessage = createChatBotMessage;
    this.setState = setStateFunc;
  }

  handleAIResponse = async (userMessage: string) => {
    // 1. Show temporary loading message
    // Note: react-chatbot-kit doesn't have a built-in 'typing' indicator easily accessible here,
    // so we just add a message and will replace/add to it later.
    // For simplicity in this setup, we'll just wait for the response.
    
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await response.json();
      const botMessage = this.createChatBotMessage(data.response);
      this.addMessageToState(botMessage);

    } catch (error) {
      const errorMessage = this.createChatBotMessage("Sorry, cannot connect right now.");
      this.addMessageToState(errorMessage);
    }
  };

  addMessageToState = (message: any) => {
    this.setState((prevState: any) => ({
      ...prevState,
      messages: [...prevState.messages, message],
    }));
  };
}

export default ActionProvider;