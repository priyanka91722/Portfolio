package dev.priyanka.portfolio;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class SearchControllerTest {
    @Test
    void buildsAPrefixQueryAndDropsSymbols() {
        assertEquals("spring:* & bo:*", SearchController.toQuery(" spring bo'& "));
        assertEquals("", SearchController.toQuery("!!"));
    }
}
