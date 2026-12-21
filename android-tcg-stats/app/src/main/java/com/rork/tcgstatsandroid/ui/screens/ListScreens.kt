package com.rork.tcgstatsandroid.ui.screens

import androidx.compose.animation.core.spring
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.layout.layout
import androidx.compose.ui.Alignment
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.Box
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.tween
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.foundation.background
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.material3.Text
import androidx.compose.material3.VerticalDivider
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.rork.tcgstatsandroid.data.PlayerEntry
import com.rork.tcgstatsandroid.data.StatsWindow
import com.rork.tcgstatsandroid.ui.AppViewModel
import com.rork.tcgstatsandroid.ui.components.CanvasBackground
import com.rork.tcgstatsandroid.ui.components.DeckRow
import com.rork.tcgstatsandroid.ui.components.DetailTopBar
import com.rork.tcgstatsandroid.ui.components.EmptyRow
import com.rork.tcgstatsandroid.ui.components.FinisherRow
import com.rork.tcgstatsandroid.ui.components.RowDivider
import com.rork.tcgstatsandroid.ui.components.TournamentRow
import com.rork.tcgstatsandroid.ui.components.cardSurface
import com.rork.tcgstatsandroid.ui.components.pressable
import com.rork.tcgstatsandroid.ui.navigation.AppActions
import com.rork.tcgstatsandroid.ui.theme.Palette

private val listPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 8.dp, bottom = 24.dp)

/** Groups list rows into one white tile, rounding only the outer corners. */
private fun Modifier.groupedRow(index: Int, count: Int): Modifier {
    val top = if (index == 0) 20.dp else 0.dp
    val bottom = if (index == count - 1) 20.dp else 0.dp
    return this
        .fillMaxWidth()
        .background(Palette.Surface, RoundedCornerShape(topStart = top, topEnd = top, bottomStart = bottom, bottomEnd = bottom))
        .padding(horizontal = 16.dp)
}

@Composable
fun AllTournamentsScreen(vm: AppViewModel, cardKey: String, window: StatsWindow, actions: AppActions, modifier: Modifier = Modifier) {
    val state by vm.state.collectAsStateWithLifecycle()
    val appearances = remember(state.dataset, cardKey, window) {
        vm.stats(cardKey, window)?.appearances.orEmpty().sortedByDescending { it.date }
    }
    CanvasBackground(modifier) {
        Column(Modifier.fillMaxSize()) {
            DetailTopBar("Tournaments", onBack = actions.back)
            LazyColumn(Modifier.navigationBarsPadding(), contentPadding = listPadding) {
                itemsIndexed(appearances, key = { _, a -> a.tournamentId }) { index, appearance ->
                    Column(Modifier.groupedRow(index, appearances.size)) {
                        if (index > 0) RowDivider()
                        TournamentRow(appearance, Modifier.pressable { actions.openTournament(appearance.tournamentId, cardKey) })
                    }
                }
                item {
                    Text(
                        if (appearances.isEmpty()) "No tournaments in this period"
                        else "${appearances.size} tournaments where this card made a decklist",
                        fontSize = 13.sp,
                        color = Palette.Muted,
                        modifier = Modifier.padding(start = 16.dp, top = 8.dp),
                    )
                }
            }
        }
    }
}

@Composable
fun AllDecksScreen(vm: AppViewModel, cardKey: String, window: StatsWindow, actions: AppActions, modifier: Modifier = Modifier) {
    val state by vm.state.collectAsStateWithLifecycle()
    val decks = remember(state.dataset, cardKey, window) { vm.stats(cardKey, window)?.topDecks.orEmpty() }
    CanvasBackground(modifier) {
        Column(Modifier.fillMaxSize()) {
            DetailTopBar("Decks", onBack = actions.back)
            LazyColumn(Modifier.navigationBarsPadding(), contentPadding = listPadding) {
                itemsIndexed(decks, key = { _, d -> d.name }) { index, deck ->
                    Column(Modifier.groupedRow(index, decks.size)) {
                        if (index > 0) RowDivider()
                        DeckRow(index + 1, deck, Modifier.pressable { actions.openDeck(cardKey, deck.name, window) })
                    }
                }
                if (decks.isEmpty()) item { EmptyRow("No decks in this period") }
            }
        }
    }
}

@Composable
fun DeckEntriesScreen(
    vm: AppViewModel,
    cardKey: String,
    deckName: String,
    window: StatsWindow,
    actions: AppActions,
    modifier: Modifier = Modifier,
) {
    val state by vm.state.collectAsStateWithLifecycle()
    val rows = remember(state.dataset, cardKey, deckName, window) {
        state.dataset?.entries(cardKey, deckName, window).orEmpty()
    }
    // Saveable so the decklist sheet reopens when returning from a card opened inside it.
    var selectedIndex by rememberSaveable { mutableStateOf<Int?>(null) }
    val selected = selectedIndex?.let { rows.getOrNull(it) }?.let { (tournament, entry) -> tournament.name to entry }
    // Unfolded foldables and tablets are wide enough for the decklist as a right-hand pane.
    val wide = LocalConfiguration.current.screenWidthDp >= 600
    val paneWidth = minOf((LocalConfiguration.current.screenWidthDp * 0.55f).dp, 400.dp)
    // Keep the last entry while the pane slides out, so its content leaves with it.
    var lastSelected by remember { mutableStateOf(selected) }
    if (selected != null) lastSelected = selected
    // One animation drives the list's right edge and the pane, so they move together.
    val paneOpen = wide && selected != null
    val paneMotion = spring<androidx.compose.ui.unit.Dp>(dampingRatio = androidx.compose.animation.core.Spring.DampingRatioNoBouncy, stiffness = 480f, visibilityThreshold = 0.5.dp)
    val listEnd = animateDpAsState(if (paneOpen) paneWidth + 1.dp else 0.dp, paneMotion, label = "listEnd")
    val paneOffset = animateDpAsState(if (paneOpen) 0.dp else paneWidth + 20.dp, paneMotion, label = "paneOffset")
    CanvasBackground(modifier) {
        Box(Modifier.fillMaxSize()) {
        // Animated values are read only during layout, so the list and pane are not
        // recomposed on every frame of the slide.
        Column(
            Modifier.fillMaxSize().layout { measurable, constraints ->
                val width = (constraints.maxWidth - listEnd.value.roundToPx()).coerceAtLeast(0)
                val placeable = measurable.measure(constraints.copy(minWidth = width, maxWidth = width))
                layout(constraints.maxWidth, placeable.height) { placeable.place(0, 0) }
            },
        ) {
            DetailTopBar(deckName, onBack = actions.back)
            LazyColumn(Modifier.navigationBarsPadding(), contentPadding = listPadding) {
                item {
                    Column(Modifier.fillMaxWidth().cardSurface().padding(horizontal = 16.dp, vertical = 6.dp)) {
                        if (rows.isEmpty()) EmptyRow("No results")
                        rows.forEachIndexed { index, (tournament, entry) ->
                            if (index > 0) RowDivider(start = 56.dp)
                            FinisherRow(
                                entry,
                                Modifier.pressable { selectedIndex = index },
                                subtitle = tournament.name,
                            )
                        }
                    }
                }
            }
        }
            if (wide && lastSelected != null) {
                Row(Modifier.align(Alignment.CenterEnd).fillMaxHeight().offset { IntOffset(paneOffset.value.roundToPx(), 0) }) {
                        VerticalDivider()
                        lastSelected?.let { (tournamentName, entry) ->
                            DecklistContent(entry, highlightKey = cardKey, tournamentName = tournamentName, onOpenCard = actions.openCard, onDismiss = { selectedIndex = null }, inPane = true, modifier = Modifier.width(paneWidth).fillMaxHeight().background(Palette.Canvas))
                        }
                }
            }
        }
    }
    if (!wide) selected?.let { (tournamentName, entry) ->
        DecklistSheet(entry, highlightKey = cardKey, tournamentName = tournamentName, onOpenCard = actions.openCard, onDismiss = { selectedIndex = null })
    }
}
