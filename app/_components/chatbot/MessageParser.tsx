class MessageParser {
  actionProvider: any;
  
  constructor(actionProvider: any) {
    this.actionProvider = actionProvider;
  }

  parse(message: string) {
    // Send EVERYTHING to the AI
    this.actionProvider.handleAIResponse(message);
  }
}

export default MessageParser;