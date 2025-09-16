import React, { useMemo } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { ActionBar } from '@/components/ActionBar';
import { DeckCounter } from '@/components/DeckCounter';
import { DiscardPile } from '@/components/DiscardPile';
import { HandView } from '@/components/HandView';
import { PlayerBadge } from '@/components/PlayerBadge';
import { TablePiles } from '@/components/TablePiles';
import { TrumpBadge } from '@/components/TrumpBadge';
import { useGameManager } from '@/hooks/useGameManager';
import { useSettings } from '@/providers/SettingsProvider';

const GameScreen = () => {
  const { state, playableCardIds, handleCardPlay, handleBeat, handleTake, handlePass } = useGameManager();
  const { settings } = useSettings();
  const { t } = useTranslation();

  const humanPlayer = state.players[0];
  const opponents = state.players.slice(1);

  const actionState = useMemo(() => {
    const humanId = humanPlayer?.id;
    const defenderId = state.players[state.defenderIndex]?.id;
    const isHumanDefender = humanId && defenderId === humanId;

    return {
      isHumanDefender,
      beatDisabled: state.turnPhase !== 'cleanup',
      takeDisabled: !isHumanDefender || (state.turnPhase !== 'defense' && state.turnPhase !== 'throw-in'),
      passDisabled: isHumanDefender || state.turnPhase !== 'throw-in',
    };
  }, [humanPlayer?.id, state.players, state.turnPhase, state.defenderIndex]);

  return (
    <View className="flex-1 bg-slate-900">
      <View className="flex-1 gap-4 p-4">
        <ScrollView horizontal contentContainerStyle={{ gap: 12 }} showsHorizontalScrollIndicator={false}>
          {opponents.map((opponent, index) => (
            <PlayerBadge
              key={opponent.id}
              name={`Bot ${index + 1}`}
              cardsCount={opponent.hand.length}
              isAttacker={state.attackerIndex === index + 1}
              isDefender={state.defenderIndex === index + 1}
            />
          ))}
          {!opponents.length && <Text className="text-slate-400">{t('menu.start')}</Text>}
        </ScrollView>

        <View className="flex-1 items-center justify-center rounded-3xl border border-slate-700 bg-slate-800/60 p-4">
          <View className="mb-3 w-full flex-row items-center justify-between">
            <TrumpBadge suit={state.trump} />
            <DeckCounter remaining={state.deck.length} />
            <DiscardPile count={state.discard.length} />
          </View>
          <TablePiles piles={state.piles} />
        </View>

        <ActionBar
          onBeat={handleBeat}
          onTake={handleTake}
          onPass={handlePass}
          disabledActions={{
            beat: actionState.beatDisabled,
            take: actionState.takeDisabled,
            pass: actionState.passDisabled,
          }}
        />

        {humanPlayer && (
          <HandView
            cards={humanPlayer.hand}
            playableIds={playableCardIds}
            onCardPress={(card) => handleCardPlay(card.id)}
            cardBack={settings.backDesign}
          />
        )}
      </View>
    </View>
  );
};

export default GameScreen;
