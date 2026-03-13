from ..models import MessageType

MESSAGE_RENDER_MAP = {
    MessageType.ASK_CONDITION: "What is the condition of this item?",
    MessageType.ASK_SIZE: "Can you confirm the exact size?",
    MessageType.ASK_MORE_PHOTOS: "Could you share more photos of the item?",
    MessageType.OFFER_SWAP: "I would like to swap for this item.",
    MessageType.ACCEPT_SWAP: "I accept this swap request.",
    MessageType.REJECT_SWAP: "Sorry, I cannot swap this item.",
    MessageType.PROPOSE_TIME: "Let's meet at the proposed time.",
    MessageType.PROPOSE_LOCATION: "Let's meet at this location.",
    MessageType.CONFIRM_MEETING: "Meeting confirmed.",
    MessageType.READY_TO_SWAP: "I am ready to complete the swap.",
    MessageType.NOT_ELIGIBLE_SWAP: "You do not have enough coins to perform this swap."
}

def render_message(message_type: MessageType) -> str:
    """Render a structured message type to human-readable text"""
    return MESSAGE_RENDER_MAP.get(message_type, "Unknown message type")
