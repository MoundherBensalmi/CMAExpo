import React from 'react';
import {View, Text, Animated, StyleSheet} from 'react-native';

export const HEADER_MAX_HEIGHT = 220;
export const HEADER_MIN_HEIGHT = 110;
export const HEADER_SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT;

interface CollapsingHeaderProps {
    scrollY: Animated.Value;
    title: string;
    subtitle: string;
    backgroundColor?: string;
    backgroundColorCollapsed?: string;
}

export const CollapsingHeader: React.FC<CollapsingHeaderProps> = (
    {
        scrollY,
        title,
        subtitle,
        backgroundColor = '#007AFF',
        backgroundColorCollapsed = '#007AFF',
    }
) => {
    const headerHeight = scrollY.interpolate({
        inputRange: [0, HEADER_SCROLL_DISTANCE],
        outputRange: [HEADER_MAX_HEIGHT, HEADER_MIN_HEIGHT],
        extrapolate: 'clamp',
    });

    const headerOpacity = scrollY.interpolate({
        inputRange: [0, HEADER_SCROLL_DISTANCE / 2, HEADER_SCROLL_DISTANCE],
        outputRange: [1, 1, 0],
        extrapolate: 'clamp',
    });

    const headerTitleOpacity = scrollY.interpolate({
        inputRange: [0, HEADER_SCROLL_DISTANCE / 2, HEADER_SCROLL_DISTANCE],
        outputRange: [0, 0, 1],
        extrapolate: 'clamp',
    });

    const imageScale = scrollY.interpolate({
        inputRange: [-100, 0, HEADER_SCROLL_DISTANCE],
        outputRange: [1.2, 1, 0.9],
        extrapolate: 'clamp',
    });

    const titleTranslateY = scrollY.interpolate({
        inputRange: [0, HEADER_SCROLL_DISTANCE],
        outputRange: [0, -20],
        extrapolate: 'clamp',
    });

    const accentOpacity = scrollY.interpolate({
        inputRange: [0, HEADER_SCROLL_DISTANCE / 3, HEADER_SCROLL_DISTANCE],
        outputRange: [1, 0.6, 0],
        extrapolate: 'clamp',
    });

    return (
        <Animated.View style={[styles.header, {height: headerHeight, backgroundColor: backgroundColorCollapsed}]}>
            {/* One UI 7 gradient background */}
            <Animated.View
                style={[
                    styles.headerBackground,
                    {
                        opacity: headerOpacity,
                        transform: [{scale: imageScale}],
                        backgroundColor
                    }
                ]}
            >

                <View style={styles.headerContent}>
                    <Animated.Text
                        style={[
                            styles.headerTitle,
                            {transform: [{translateY: titleTranslateY}]}
                        ]}
                    >
                        {title}
                    </Animated.Text>
                    <Text style={styles.headerSubtitle}>{subtitle}</Text>
                </View>

                {/* One UI 7 bottom blur indicator */}
                <Animated.View style={[styles.blurIndicator, {opacity: accentOpacity}]} />
            </Animated.View>

            {/* Small header that appears when collapsed */}
            <Animated.View
                style={[
                    styles.smallHeader,
                    {
                        opacity: headerTitleOpacity,
                        backgroundColor: backgroundColorCollapsed
                    }
                ]}
            >
                <View style={styles.smallHeaderContent}>
                    <Text style={styles.smallHeaderTitle}>{title}</Text>
                </View>
            </Animated.View>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    header: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.15,
        shadowRadius: 8,
    },
    headerBackground: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        overflow: 'hidden',
    },
    headerContent: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '700', // One UI 7 bold weight
        color: '#FFFFFF',
        textAlign: 'center',
        letterSpacing: -0.5,
        fontFamily: 'SamsungOne', // One UI font family (fallback to system)
    },
    headerSubtitle: {
        fontSize: 17,
        color: '#ffffff', // One UI 7 secondary text color
        textAlign: 'center',
        marginTop: 6,
        fontWeight: '400',
        letterSpacing: 0.2,
    },
    smallHeader: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: HEADER_MIN_HEIGHT,
        justifyContent: 'center',
        alignItems: 'flex-start',
        paddingHorizontal: 20,
        paddingTop: 20,
        borderBottomWidth: 0.5,
        borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    },
    smallHeaderContent: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20,
    },
    smallHeaderTitle: {
        fontSize: 22,
        fontWeight: '600',
        color: '#FFFFFF',
        marginLeft: 8,
        letterSpacing: -0.3,
    },
    blurIndicator: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
});