'use client';

import { Container, Grid, Box } from '@mui/material';
import LeftSideSection from './components/LeftSideSection';
import MiddleSection from './components/MiddleSection';
import RightSection from './components/RightSection';
import { useSearchParams } from 'next/navigation';


export default function DashboardPage() {
    const searchParams = useSearchParams();
    const userType = searchParams.get('type');

    return (
        <>
            {userType == "corporate" ? (
                <Box>

                </Box>
            ) : (
                <Box
                    sx={{
                        minHeight: '100vh',
                        bgcolor: 'background.default',
                        overflow: 'hidden', // Prevent page scroll
                    }}
                >
                    <Container
                        maxWidth="xl"
                        sx={{
                            height: '100vh', // Full viewport height
                            py: 2,
                            display: 'flex',
                            flexDirection: 'column',
                        }}
                    >
                        <Grid
                            container
                            spacing={2}
                            sx={{
                                height: '100%',
                                flexWrap: 'nowrap', // Prevent wrapping on desktop
                            }}
                        >
                            {/* Left Section - Fixed */}
                            <Grid
                                size={{ xs: 12, md: 3 }}
                                sx={{
                                    height: '100%',
                                    overflow: 'hidden',
                                }}
                            >
                                <Box sx={{ height: '100%', overflowY: 'auto', pr: 1 }}>
                                    <LeftSideSection />
                                </Box>
                            </Grid>

                            {/* Middle Section - Fixed header, scrollable posts */}
                            <Grid
                                size={{ xs: 12, md: 6 }}
                                sx={{
                                    height: '100%',
                                    overflow: 'hidden',
                                }}
                            >
                                <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                                    <MiddleSection />
                                </Box>
                            </Grid>

                            {/* Right Section - Fixed */}
                            <Grid
                                size={{ xs: 12, md: 3 }}
                                sx={{
                                    height: '100%',
                                    overflow: 'hidden',
                                }}
                            >
                                <Box sx={{ height: '100%', overflowY: 'auto', pr: 1 }}>
                                    <RightSection />
                                </Box>
                            </Grid>
                        </Grid>
                    </Container>
                </Box>
            )}
        </>
    );
}