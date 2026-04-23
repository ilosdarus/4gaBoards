import React, { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import clsx from 'clsx';
import pick from 'lodash/pick';
import PropTypes from 'prop-types';

import Paths from '../../constants/Paths';
import BoardActionsPopup from '../BoardActionsPopup';
import CardMovePopup from '../CardMovePopup';
import CardSearch from '../CardSearch';
import ConnectionsPopup from '../ConnectionsPopup';
import DeletePopup from '../DeletePopup';
import DueDateEditPopup from '../DueDateEditPopup';
import LabelsPopup from '../LabelsPopup';
import MembershipsPopup from '../MembershipsPopup';
import MembershipPermissionsSelectStep from '../MembershipPermissionsSelectStep';
import Memberships from '../Memberships';
import { Icon, IconType, IconSize, Button, ButtonStyle } from '../Utils';
import Filters from './Filters';

import * as gs from '../../global.module.scss';
import * as s from './BoardActions.module.scss';

const BoardActions = React.memo(
  ({
    projectId,
    cardCount,
    isFiltered,
    filteredCardCount,
    memberships,
    allBoardCardAndTaskMemberships,
    labels,
    filterUsers,
    filterLabels,
    allUsers,
    canEdit,
    isProjectManager,
    board,
    boardSearchParams,
    boardMembershipId,
    isSubscribed,
    mailTokens,
    mailTokenCount,
    mailServiceAvailable,
    mailServiceInboundEmail,
    viewMode,
    isMultiSelectMode,
    selectedCardIds,
    allProjectsToLists,
    boardAndCardMemberships,
    allLabels,
    onViewModeChange,
    onMultiSelectModeToggle,
    onCardSelect,
    onCardDeselect,
    onMembershipCreate,
    onMembershipUpdate,
    onMembershipDelete,
    onUserToFilterAdd,
    onUserFromFilterRemove,
    onLabelToFilterAdd,
    onLabelFromFilterRemove,
    onLabelCreate,
    onLabelUpdate,
    onLabelDelete,
    onBoardUpdate,
    onBoardDelete,
    onBoardExport,
    onBoardSearchParamsUpdate,
    onActivitiesFetch,
    onMailTokenCreate,
    onMailTokenUpdate,
    onMailTokenDelete,
    onCardsMove,
    onCardsTransfer,
    onCardsDuplicate,
    onCardsDelete,
    onCardsDueDateUpdate,
    onCardsLabelAdd,
    onCardsLabelRemove,
    onCardsUserAdd,
    onCardsUserRemove,
    onBoardFetch,
  }) => {
    const [t] = useTranslation();

    const handleConnectionsUpdate = useCallback(
      (data) => {
        onBoardUpdate(board.id, data);
      },
      [board.id, onBoardUpdate],
    );

    const handleToggleSubscriptionClick = useCallback(() => {
      onMembershipUpdate(boardMembershipId, {
        isSubscribed: !isSubscribed,
      });
    }, [boardMembershipId, isSubscribed, onMembershipUpdate]);

    const handleMultiSelectToggle = useCallback(() => {
      onMultiSelectModeToggle();
    }, [onMultiSelectModeToggle]);

    const handleCardsMove = useCallback(
      (listId) => {
        onCardsMove(selectedCardIds, listId);
      },
      [selectedCardIds, onCardsMove],
    );

    const handleCardsTransfer = useCallback(
      (boardId, listId) => {
        onCardsTransfer(selectedCardIds, boardId, listId);
      },
      [selectedCardIds, onCardsTransfer],
    );

    const handleCardsDuplicate = useCallback(() => {
      onCardsDuplicate(selectedCardIds);
    }, [selectedCardIds, onCardsDuplicate]);

    const handleCardsDelete = useCallback(() => {
      onCardsDelete(selectedCardIds);
    }, [selectedCardIds, onCardsDelete]);

    const handleCardsDueDateUpdate = useCallback(
      (dueDate) => {
        onCardsDueDateUpdate(selectedCardIds, dueDate);
      },
      [selectedCardIds, onCardsDueDateUpdate],
    );

    const handleCardsLabelAdd = useCallback(
      (labelId) => {
        onCardsLabelAdd(selectedCardIds, labelId);
      },
      [selectedCardIds, onCardsLabelAdd],
    );

    const handleCardsLabelRemove = useCallback(
      (labelId) => {
        onCardsLabelRemove(selectedCardIds, labelId);
      },
      [selectedCardIds, onCardsLabelRemove],
    );

    const handleCardsUserAdd = useCallback(
      (userId) => {
        onCardsUserAdd(selectedCardIds, userId);
      },
      [selectedCardIds, onCardsUserAdd],
    );

    const handleCardsUserRemove = useCallback(
      (userId) => {
        onCardsUserRemove(selectedCardIds, userId);
      },
      [selectedCardIds, onCardsUserRemove],
    );

    const commonMembers = useCallback(() => {
      if (selectedCardIds.length === 0) return [];
      return allBoardCardAndTaskMemberships.filter((m) => {
        return selectedCardIds.every((cardId) => {
          return m.cardId === cardId || m.cardIds?.includes(cardId);
        });
      });
    }, [selectedCardIds, allBoardCardAndTaskMemberships]);

    const currentLabelIds = useCallback(() => {
      if (selectedCardIds.length === 0) return [];
      const labelSet = new Set();
      allLabels.forEach((label) => {
        if (label.cardIds?.some((cardId) => selectedCardIds.includes(cardId))) {
          labelSet.add(label.id);
        }
      });
      return Array.from(labelSet);
    }, [selectedCardIds, allLabels]);

    const currentUserIds = useCallback(() => {
      if (selectedCardIds.length === 0) return [];
      const userSet = new Set();
      allBoardCardAndTaskMemberships.forEach((m) => {
        if (m.user && (m.cardId && selectedCardIds.includes(m.cardId) || m.cardIds?.some((cardId) => selectedCardIds.includes(cardId)))) {
          userSet.add(m.user.id);
        }
      });
      return Array.from(userSet);
    }, [selectedCardIds, allBoardCardAndTaskMemberships]);

    const multiSelectActions = isMultiSelectMode && selectedCardIds.length > 0 && canEdit;

    return (
      <div className={clsx(s.wrapper, gs.scrollableX)}>
        <Button style={ButtonStyle.Icon} title={isSubscribed ? t('action.unsubscribe') : t('action.subscribe')} onClick={handleToggleSubscriptionClick} className={clsx(s.action, s.subscriptionButton)}>
          <Icon type={isSubscribed ? IconType.Bell : IconType.BellEmpty} size={IconSize.Size14} />
        </Button>
        <div title={board.name} className={clsx(s.title, s.action)}>
          {board.name}
        </div>
        <div className={clsx(s.cardsCount, s.action, s.cardsCountAction)}>
          {isFiltered ? t('common.ofCards', { filteredCount: filteredCardCount, count: cardCount }) : t('common.cards', { count: cardCount })}
        </div>
        <div className={s.githubAction}>
          <ConnectionsPopup defaultData={pick(board, ['isGithubConnected', 'githubRepo'])} onUpdate={handleConnectionsUpdate} offset={16}>
            <Icon
              type={IconType.GitHub}
              size={IconSize.Size14}
              className={clsx(board.isGithubConnected ? s.githubGreen : s.githubGrey)}
              title={board.isGithubConnected ? t('common.connectedToGithub', { repo: board.githubRepo }) : t('common.notConnectedToGithub')}
            />
          </ConnectionsPopup>
        </div>
        <div className={s.action}>
          <Memberships
            items={memberships}
            allUsers={allUsers}
            permissionsSelectStep={MembershipPermissionsSelectStep}
            canEdit={isProjectManager}
            onCreate={onMembershipCreate}
            onUpdate={onMembershipUpdate}
            onDelete={onMembershipDelete}
          />
        </div>
        <div className={clsx(s.action, s.actionFlex)}>
          <CardSearch defaultValue={boardSearchParams.query} matchCase={boardSearchParams.matchCase} anyMatch={boardSearchParams.anyMatch} onBoardSearchParamsUpdate={onBoardSearchParamsUpdate} />
          <Filters
            users={filterUsers}
            labels={filterLabels}
            allBoardMemberships={allBoardCardAndTaskMemberships}
            boardMemberships={memberships}
            allLabels={labels}
            canEdit={canEdit}
            dueDate={boardSearchParams.dueDate}
            justSelectedDay={boardSearchParams.justSelectedDay}
            onlyWithNotifications={boardSearchParams.onlyWithNotifications}
            onUserAdd={onUserToFilterAdd}
            onUserRemove={onUserFromFilterRemove}
            onLabelAdd={onLabelToFilterAdd}
            onLabelRemove={onLabelFromFilterRemove}
            onLabelCreate={onLabelCreate}
            onLabelUpdate={onLabelUpdate}
            onLabelDelete={onLabelDelete}
            onBoardSearchParamsUpdate={onBoardSearchParamsUpdate}
          />
        </div>
        <div className={s.action}>
          <Button style={ButtonStyle.IconBase} title={t('common.switchToBoardView')} onClick={() => onViewModeChange('board')} className={clsx(s.switchViewButton, viewMode === 'board' && s.active)}>
            <Icon type={IconType.Board} size={IconSize.Size18} />
          </Button>
          <Button style={ButtonStyle.IconBase} title={t('common.switchToListView')} onClick={() => onViewModeChange('list')} className={clsx(s.switchViewButton, viewMode === 'list' && s.active)}>
            <Icon type={IconType.List} size={IconSize.Size18} />
          </Button>
        </div>
        <div className={s.action}>
          <Button
            style={ButtonStyle.IconBase}
            title={isMultiSelectMode ? t('action.exitMultiSelect') : t('action.enterMultiSelect')}
            onClick={handleMultiSelectToggle}
            className={clsx(s.multiSelectButton, isMultiSelectMode && s.active)}
          >
            <Icon type={IconType.Switch} size={IconSize.Size18} />
          </Button>
          {isMultiSelectMode && (
            <span className={s.selectedCount} title={t('common.selectedCards', { count: selectedCardIds.length })}>
              {t('common.selectedCards', { count: selectedCardIds.length })}
            </span>
          )}
        </div>
        {multiSelectActions && (
          <div className={clsx(s.action, s.multiSelectActions)}>
            <CardMovePopup
              projectsToLists={allProjectsToLists}
              defaultPath={pick(board, ['projectId', 'id'])}
              onMove={handleCardsMove}
              onTransfer={handleCardsTransfer}
              onBoardFetch={onBoardFetch}
            >
              <Button style={ButtonStyle.IconBase} title={t('action.moveCards')} className={s.multiSelectActionButton}>
                <Icon type={IconType.MoveUpDown} size={IconSize.Size16} />
              </Button>
            </CardMovePopup>
            <Button style={ButtonStyle.IconBase} title={t('action.duplicateCards')} onClick={handleCardsDuplicate} className={s.multiSelectActionButton}>
              <Icon type={IconType.Duplicate} size={IconSize.Size16} />
            </Button>
            <DueDateEditPopup defaultValue={null} onUpdate={handleCardsDueDateUpdate}>
              <Button style={ButtonStyle.IconBase} title={t('action.editDueDate')} className={s.multiSelectActionButton}>
                <Icon type={IconType.Calendar} size={IconSize.Size16} />
              </Button>
            </DueDateEditPopup>
            <MembershipsPopup
              items={boardAndCardMemberships}
              currentUserIds={currentUserIds()}
              memberships={memberships}
              onUserSelect={handleCardsUserAdd}
              onUserDeselect={handleCardsUserRemove}
              offset={0}
            >
              <Button style={ButtonStyle.IconBase} title={t('action.addMember')} className={s.multiSelectActionButton}>
                <Icon type={IconType.UserAdd} size={IconSize.Size16} />
              </Button>
            </MembershipsPopup>
            <LabelsPopup
              items={allLabels}
              currentIds={currentLabelIds()}
              onSelect={handleCardsLabelAdd}
              onDeselect={handleCardsLabelRemove}
              onCreate={onLabelCreate}
              onUpdate={onLabelUpdate}
              onDelete={onLabelDelete}
              canEdit={canEdit}
              offset={0}
              disabled={!canEdit}
            >
              <Button style={ButtonStyle.IconBase} title={t('common.editLabels')} className={s.multiSelectActionButton}>
                <Icon type={IconType.Labels} size={IconSize.Size16} />
              </Button>
            </LabelsPopup>
            <DeletePopup
              title={t('common.deleteCards_title')}
              content={t('common.areYouSureYouWantToDeleteTheseCards', { count: selectedCardIds.length })}
              buttonContent={t('action.delete')}
              onConfirm={handleCardsDelete}
            >
              <Button style={ButtonStyle.IconBase} title={t('action.deleteCards')} className={s.multiSelectActionButton}>
                <Icon type={IconType.Trash} size={IconSize.Size16} />
              </Button>
            </DeletePopup>
          </div>
        )}
        {isProjectManager && (
          <div className={clsx(s.action, s.actionRightFirst)}>
            <Link to={Paths.SETTINGS_PROJECT.replace(':id', projectId)}>
              <Button style={ButtonStyle.Icon} title={t('common.projectSettings')}>
                <Icon type={IconType.ProjectSettings} size={IconSize.Size18} />
              </Button>
            </Link>
          </div>
        )}

        <div className={clsx(s.action, !isProjectManager && s.actionRightFirst)}>
          <BoardActionsPopup
            activities={board.activities}
            isActivitiesFetching={board.isActivitiesFetching}
            isAllActivitiesFetched={board.isAllActivitiesFetched}
            lastActivityId={board.lastActivityId}
            defaultDataRename={pick(board, 'name')}
            defaultDataGithub={pick(board, ['isGithubConnected', 'githubRepo'])}
            createdAt={board.createdAt}
            createdBy={board.createdBy}
            updatedAt={board.updatedAt}
            updatedBy={board.updatedBy}
            memberships={board.memberships}
            isProjectManager={isProjectManager}
            canEdit={canEdit}
            mailTokens={mailTokens}
            mailTokenCount={mailTokenCount}
            mailServiceAvailable={mailServiceAvailable}
            mailServiceInboundEmail={mailServiceInboundEmail}
            onUpdate={(data) => onBoardUpdate(board.id, data)}
            onExport={(data) => onBoardExport(board.id, data)}
            onDelete={() => onBoardDelete(board.id)}
            onActivitiesFetch={onActivitiesFetch}
            onMailTokenCreate={onMailTokenCreate}
            onMailTokenUpdate={onMailTokenUpdate}
            onMailTokenDelete={onMailTokenDelete}
            position="right-start"
            offset={10}
            hideCloseButton
          >
            <Button style={ButtonStyle.Icon} title={t('common.editBoard', { context: 'title' })}>
              <Icon type={IconType.EllipsisVertical} size={IconSize.Size18} />
            </Button>
          </BoardActionsPopup>
        </div>
        <div className={clsx(s.action, s.actionRightLast)}>
          <Link to={Paths.PROJECTS.replace(':id', projectId)}>
            <Button style={ButtonStyle.Icon} title={t('common.backToProject')}>
              <Icon type={IconType.ArrowLeftBig} size={IconSize.Size18} />
            </Button>
          </Link>
        </div>
      </div>
    );
  },
);

BoardActions.propTypes = {
  projectId: PropTypes.string.isRequired,
  cardCount: PropTypes.number.isRequired,
  isFiltered: PropTypes.bool.isRequired,
  filteredCardCount: PropTypes.number.isRequired,
  memberships: PropTypes.array.isRequired, // eslint-disable-line react/forbid-prop-types
  allBoardCardAndTaskMemberships: PropTypes.array.isRequired, // eslint-disable-line react/forbid-prop-types
  labels: PropTypes.array.isRequired, // eslint-disable-line react/forbid-prop-types
  filterUsers: PropTypes.array.isRequired, // eslint-disable-line react/forbid-prop-types
  filterLabels: PropTypes.array.isRequired, // eslint-disable-line react/forbid-prop-types
  allUsers: PropTypes.array.isRequired, // eslint-disable-line react/forbid-prop-types
  canEdit: PropTypes.bool.isRequired,
  isProjectManager: PropTypes.bool.isRequired,
  board: PropTypes.object.isRequired, // eslint-disable-line react/forbid-prop-types
  boardSearchParams: PropTypes.object.isRequired, // eslint-disable-line react/forbid-prop-types
  boardMembershipId: PropTypes.string.isRequired,
  isSubscribed: PropTypes.bool.isRequired,
  mailTokens: PropTypes.array.isRequired, // eslint-disable-line react/forbid-prop-types
  mailTokenCount: PropTypes.number.isRequired,
  mailServiceAvailable: PropTypes.bool.isRequired,
  mailServiceInboundEmail: PropTypes.string.isRequired,
  viewMode: PropTypes.string.isRequired,
  isMultiSelectMode: PropTypes.bool.isRequired,
  selectedCardIds: PropTypes.array.isRequired, // eslint-disable-line react/forbid-prop-types
  allProjectsToLists: PropTypes.array.isRequired, // eslint-disable-line react/forbid-prop-types
  boardAndCardMemberships: PropTypes.array.isRequired, // eslint-disable-line react/forbid-prop-types
  allLabels: PropTypes.array.isRequired, // eslint-disable-line react/forbid-prop-types
  onViewModeChange: PropTypes.func.isRequired,
  onMultiSelectModeToggle: PropTypes.func.isRequired,
  onCardSelect: PropTypes.func.isRequired,
  onCardDeselect: PropTypes.func.isRequired,
  onMembershipCreate: PropTypes.func.isRequired,
  onMembershipUpdate: PropTypes.func.isRequired,
  onMembershipDelete: PropTypes.func.isRequired,
  onUserToFilterAdd: PropTypes.func.isRequired,
  onUserFromFilterRemove: PropTypes.func.isRequired,
  onLabelToFilterAdd: PropTypes.func.isRequired,
  onLabelFromFilterRemove: PropTypes.func.isRequired,
  onLabelCreate: PropTypes.func.isRequired,
  onLabelUpdate: PropTypes.func.isRequired,
  onLabelDelete: PropTypes.func.isRequired,
  onBoardUpdate: PropTypes.func.isRequired,
  onBoardDelete: PropTypes.func.isRequired,
  onBoardExport: PropTypes.func.isRequired,
  onBoardSearchParamsUpdate: PropTypes.func.isRequired,
  onActivitiesFetch: PropTypes.func.isRequired,
  onMailTokenCreate: PropTypes.func.isRequired,
  onMailTokenUpdate: PropTypes.func.isRequired,
  onMailTokenDelete: PropTypes.func.isRequired,
  onCardsMove: PropTypes.func.isRequired,
  onCardsTransfer: PropTypes.func.isRequired,
  onCardsDuplicate: PropTypes.func.isRequired,
  onCardsDelete: PropTypes.func.isRequired,
  onCardsDueDateUpdate: PropTypes.func.isRequired,
  onCardsLabelAdd: PropTypes.func.isRequired,
  onCardsLabelRemove: PropTypes.func.isRequired,
  onCardsUserAdd: PropTypes.func.isRequired,
  onCardsUserRemove: PropTypes.func.isRequired,
  onBoardFetch: PropTypes.func.isRequired,
};

export default BoardActions;
