import EntryActionTypes from '../constants/EntryActionTypes';

const createCard = (listId, data, autoOpen, index) => ({
  type: EntryActionTypes.CARD_CREATE,
  payload: {
    listId,
    data,
    autoOpen,
    index,
  },
});

const handleCardCreate = (card) => ({
  type: EntryActionTypes.CARD_CREATE_HANDLE,
  payload: {
    card,
  },
});

const updateCard = (id, data) => ({
  type: EntryActionTypes.CARD_UPDATE,
  payload: {
    id,
    data,
  },
});

const updateCurrentCard = (data) => ({
  type: EntryActionTypes.CURRENT_CARD_UPDATE,
  payload: {
    data,
  },
});

const handleCardUpdate = (card) => ({
  type: EntryActionTypes.CARD_UPDATE_HANDLE,
  payload: {
    card,
  },
});

const moveCard = (id, listId, index = 0) => ({
  type: EntryActionTypes.CARD_MOVE,
  payload: {
    id,
    listId,
    index,
  },
});

const moveCards = (cardIds, listId, index = 0) => ({
  type: EntryActionTypes.CARDS_MOVE,
  payload: {
    cardIds,
    listId,
    index,
  },
});

const moveCurrentCard = (listId, index = 0) => ({
  type: EntryActionTypes.CURRENT_CARD_MOVE,
  payload: {
    listId,
    index,
  },
});

const transferCard = (id, boardId, listId, index = 0) => ({
  type: EntryActionTypes.CARD_TRANSFER,
  payload: {
    id,
    boardId,
    listId,
    index,
  },
});

const transferCards = (cardIds, boardId, listId, index = 0) => ({
  type: EntryActionTypes.CARDS_TRANSFER,
  payload: {
    cardIds,
    boardId,
    listId,
    index,
  },
});

const transferCurrentCard = (boardId, listId, index = 0) => ({
  type: EntryActionTypes.CURRENT_CARD_TRANSFER,
  payload: {
    boardId,
    listId,
    index,
  },
});

const duplicateCard = (id) => ({
  type: EntryActionTypes.CARD_DUPLICATE,
  payload: {
    id,
  },
});

const duplicateCards = (cardIds) => ({
  type: EntryActionTypes.CARDS_DUPLICATE,
  payload: {
    cardIds,
  },
});

const duplicateCurrentCard = () => ({
  type: EntryActionTypes.CURRENT_CARD_DUPLICATE,
  payload: {},
});

const handleCardDuplicate = (card) => ({
  type: EntryActionTypes.CARD_DUPLICATE_HANDLE,
  payload: {
    card,
  },
});

const deleteCard = (id) => ({
  type: EntryActionTypes.CARD_DELETE,
  payload: {
    id,
  },
});

const deleteCards = (cardIds) => ({
  type: EntryActionTypes.CARDS_DELETE,
  payload: {
    cardIds,
  },
});

const deleteCurrentCard = () => ({
  type: EntryActionTypes.CURRENT_CARD_DELETE,
  payload: {},
});

const handleCardDelete = (card) => ({
  type: EntryActionTypes.CARD_DELETE_HANDLE,
  payload: {
    card,
  },
});

const updateCardsDueDate = (cardIds, dueDate) => ({
  type: EntryActionTypes.CARDS_DUE_DATE_UPDATE,
  payload: {
    cardIds,
    dueDate,
  },
});

export default {
  createCard,
  handleCardCreate,
  updateCard,
  updateCurrentCard,
  handleCardUpdate,
  moveCard,
  moveCards,
  moveCurrentCard,
  transferCard,
  transferCards,
  transferCurrentCard,
  duplicateCard,
  duplicateCards,
  duplicateCurrentCard,
  handleCardDuplicate,
  deleteCard,
  deleteCards,
  deleteCurrentCard,
  handleCardDelete,
  updateCardsDueDate,
};
