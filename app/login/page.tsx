'use client';

import React, { useState } from 'react';
import {
    Container,
    Box,
    Typography,
    Paper,
    TextField,
    Button,
    FormControlLabel,
    Checkbox,
    Link,
    Alert,
    InputAdornment,
    IconButton,
    Divider,
    Tabs,
    Tab,
    Stack,
    Avatar,
    useTheme,
} from '@mui/material';
import {
    Email,
    Lock,
    Visibility,
    VisibilityOff,
    Business,
    Person,
    ArrowForward,
    Star,
    EmojiEvents,
    TrendingUp,
    Groups,
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { useUser } from '@/contexts/UserContext';

// Login schema for validation
const loginSchema = z.object({
    email: z.string().email('Please enter a valid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    rememberMe: z.boolean().optional(),
});

type LoginFormData = z.infer<typeof loginSchema>;

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

function TabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;
    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`login-tabpanel-${index}`}
            aria-labelledby={`login-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
        </div>
    );
}

export default function LoginPage() {
    const router = useRouter();
    const theme = useTheme();
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [loginError, setLoginError] = useState<string | null>(null);
    const [tabValue, setTabValue] = useState(0);
    const { setUser, setUserRole } = useUser();

    const searchParams = useSearchParams();
    const userType = searchParams.get('type');
    console.log("userType", userType)

    const {
        control,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: '',
            rememberMe: false,
        },
    });

    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setTabValue(newValue);
        setLoginError(null);
        reset();
    };

    const onSubmit = async (data: LoginFormData) => {
        setLoading(true);
        setLoginError(null);

        try {
            // ✅ tabValue is always set — works for both direct login and post-register redirect
            const isCorporate = tabValue === 0;
            const userType = isCorporate ? 'corporate' : 'employee';
            const endpoint = isCorporate
                ? `${process.env.NEXT_PUBLIC_SERVER_URL}/corporate/login`
                : `${process.env.NEXT_PUBLIC_SERVER_URL}/employee/login`;

            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: data.email,
                    password: data.password,
                    userType, // ✅ always derived from tab, never from query params
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                setLoginError(result.message || 'Login failed. Please try again.');
                return;
            }

            localStorage.setItem('token', result.token);
            localStorage.setItem('userType', userType);
            localStorage.setItem('user', JSON.stringify(result.data));

            setUser({
                id: result.data._id || result.data.id,
                name: result.data.companyName || result.data.name,
                email: result.data.email,
                role: userType,
                avatar: result.data.avatar,
            });
            setUserRole(userType);

            if (data.rememberMe) {
                localStorage.setItem('rememberedEmail', data.email);
            } else {
                localStorage.removeItem('rememberedEmail');
            }

            router.push(`/dashboard/${userType}`);

        } catch (error) {
            setLoginError('Network error. Please check your connection and try again.');
        } finally {
            setLoading(false);
        }
    };

    // Auto-select tab based on query param when redirected from register
    React.useEffect(() => {
        if (userType === 'employee') {
            setTabValue(1);
        } else {
            setTabValue(0); // default to corporate
        }
    }, [userType]);

    // Pre-fill remembered email
    React.useEffect(() => {
        const rememberedEmail = localStorage.getItem('rememberedEmail');
        if (rememberedEmail) {
            reset({ email: rememberedEmail, password: '', rememberMe: true });
        }
    }, [reset]);

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                bgcolor: 'background.default',
            }}
        >
            {/* Left Side - Image & Branding (50% width) */}
            <Box
                sx={{
                    flex: { md: '0 0 50%' },
                    display: { xs: 'none', md: 'flex' },
                    position: 'relative',
                    overflow: 'hidden',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                }}
            >

                {/* Centered Image Container */}
                <Box
                    sx={{
                        position: 'relative',
                        width: '60%', // Smaller width (60% of parent)
                        height: '50%', // Smaller height (50% of parent)
                        minWidth: 600,
                        minHeight: 650,
                        maxWidth: 450,
                        maxHeight: 400,
                        zIndex: 2,
                        mb: 4,
                    }}
                >
                    <Box
                        sx={{
                            position: 'relative',
                            width: '100%',
                            height: '100%',
                            borderRadius: 4,
                            overflow: 'hidden',
                            boxShadow: '0 30px 60px rgba(0,0,0,0.4)',
                            transform: 'perspective(1000px) rotateY(-5deg)',
                            transition: 'transform 0.3s ease',
                            '&:hover': {
                                transform: 'perspective(1000px) rotateY(0deg)',
                            },
                        }}
                    >
                        <Image
                            src='/images/corporate-login.jpg'
                            alt='Corporate Login Illustration'
                            fill
                            style={{
                                objectFit: 'cover',
                            }}
                            priority
                        />
                    </Box>
                </Box>
            </Box>

            {/* Right Side - Login Form (50% width) */}
            <Box
                sx={{
                    flex: { md: '0 0 50%' },
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    p: { xs: 3, sm: 4 },
                }}
            >
                <Paper
                    elevation={0}
                    sx={{
                        width: '100%',
                        maxWidth: 450,
                        p: { xs: 3, sm: 4 },
                        borderRadius: 4,
                        border: '1px solid',
                        borderColor: 'divider',
                        bgcolor: 'background.paper',
                    }}
                >
                    {/* Mobile Logo (visible only on mobile) */}
                    <Box
                        sx={{
                            display: { xs: 'flex', md: 'none' },
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 1,
                            mb: 3,
                        }}
                    >
                        <Avatar sx={{ bgcolor: 'primary.main' }}>
                            <EmojiEvents />
                        </Avatar>
                        <Typography variant="h5" fontWeight="bold">
                            Wallex
                        </Typography>
                    </Box>

                    <Typography variant="h5" fontWeight="bold" gutterBottom>
                        Welcome Back
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                        Sign in to access your rewards dashboard
                    </Typography>

                    {/* Tabs */}
                    <Tabs
                        value={tabValue}
                        onChange={handleTabChange}
                        variant="fullWidth"
                        sx={{
                            mb: 2,
                            '& .MuiTab-root': {
                                py: 1.5,
                                fontSize: '0.9rem',
                                fontWeight: 500,
                            },
                        }}
                    >
                        <Tab
                            icon={<Business sx={{ fontSize: 20 }} />}
                            iconPosition="start"
                            label="Corporate"
                        />
                        <Tab
                            icon={<Person sx={{ fontSize: 20 }} />}
                            iconPosition="start"
                            label="Employee"
                        />
                    </Tabs>

                    {/* Corporate Login Form */}
                    <TabPanel value={tabValue} index={0}>
                        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
                            {loginError && (
                                <Alert severity="error" sx={{ mb: 3 }}>
                                    {loginError}
                                </Alert>
                            )}

                            <Controller
                                name="email"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Corporate Email"
                                        type="email"
                                        fullWidth
                                        required
                                        margin="normal"
                                        error={!!errors.email}
                                        helperText={errors.email?.message}
                                        slotProps={{
                                            input: {
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <Email color="action" />
                                                    </InputAdornment>
                                                ),
                                            },
                                        }}
                                    />
                                )}
                            />

                            <Controller
                                name="password"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Password"
                                        type={showPassword ? 'text' : 'password'}
                                        fullWidth
                                        required
                                        margin="normal"
                                        error={!!errors.password}
                                        helperText={errors.password?.message}
                                        slotProps={{
                                            input: {
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <Lock color="action" />
                                                    </InputAdornment>
                                                ),
                                                endAdornment: (
                                                    <InputAdornment position="end">
                                                        <IconButton
                                                            onClick={() => setShowPassword(!showPassword)}
                                                            edge="end"
                                                        >
                                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                                        </IconButton>
                                                    </InputAdornment>
                                                ),
                                            },
                                        }}
                                    />
                                )}
                            />

                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    mt: 2,
                                }}
                            >
                                <Controller
                                    name="rememberMe"
                                    control={control}
                                    render={({ field }) => (
                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    checked={field.value}
                                                    onChange={(e) => field.onChange(e.target.checked)}
                                                />
                                            }
                                            label="Remember me"
                                        />
                                    )}
                                />
                                <Link
                                    component="button"
                                    type="button"
                                    onClick={() => router.push('/forgot-password')}
                                    variant="body2"
                                    underline="hover"
                                >
                                    Forgot password?
                                </Link>
                            </Box>

                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                size="large"
                                disabled={loading}
                                endIcon={!loading && <ArrowForward />}
                                sx={{ mt: 3, mb: 2, py: 1.5 }}
                            >
                                {loading ? 'Signing in...' : 'Sign in'}
                            </Button>

                            <Divider sx={{ my: 2 }}>
                                <Typography variant="body2" color="text.secondary">
                                    New to Wallex?
                                </Typography>
                            </Divider>

                            <Button
                                fullWidth
                                variant="outlined"
                                onClick={() => router.push('/register')}
                                sx={{ py: 1.5 }}
                            >
                                Create Corporate Account
                            </Button>
                        </Box>
                    </TabPanel>

                    {/* Employee Login Form */}
                    <TabPanel value={tabValue} index={1}>
                        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
                            {loginError && (
                                <Alert severity="error" sx={{ mb: 3 }}>
                                    {loginError}
                                </Alert>
                            )}

                            <Controller
                                name="email"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Employee Email"
                                        type="email"
                                        fullWidth
                                        required
                                        margin="normal"
                                        error={!!errors.email}
                                        helperText={errors.email?.message}
                                        slotProps={{
                                            input: {
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <Email color="action" />
                                                    </InputAdornment>
                                                ),
                                            },
                                        }}
                                    />
                                )}
                            />

                            <Controller
                                name="password"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Password"
                                        type={showPassword ? 'text' : 'password'}
                                        fullWidth
                                        required
                                        margin="normal"
                                        error={!!errors.password}
                                        helperText={errors.password?.message}
                                        slotProps={{
                                            input: {
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <Lock color="action" />
                                                    </InputAdornment>
                                                ),
                                                endAdornment: (
                                                    <InputAdornment position="end">
                                                        <IconButton
                                                            onClick={() => setShowPassword(!showPassword)}
                                                            edge="end"
                                                        >
                                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                                        </IconButton>
                                                    </InputAdornment>
                                                ),
                                            },
                                        }}
                                    />
                                )}
                            />

                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    mt: 2,
                                }}
                            >
                                <Controller
                                    name="rememberMe"
                                    control={control}
                                    render={({ field }) => (
                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    checked={field.value}
                                                    onChange={(e) => field.onChange(e.target.checked)}
                                                />
                                            }
                                            label="Remember me"
                                        />
                                    )}
                                />
                                <Link
                                    component="button"
                                    type="button"
                                    onClick={() => router.push('/forgot-password')}
                                    variant="body2"
                                    underline="hover"
                                >
                                    Forgot password?
                                </Link>
                            </Box>

                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                size="large"
                                disabled={loading}
                                endIcon={!loading && <ArrowForward />}
                                sx={{ mt: 3, mb: 2, py: 1.5 }}
                            >
                                {loading ? 'Signing in...' : 'Sign in'}
                            </Button>

                            <Divider sx={{ my: 2 }}>
                                <Typography variant="body2" color="text.secondary">
                                    Don't have an account?
                                </Typography>
                            </Divider>

                            <Button
                                fullWidth
                                variant="outlined"
                                onClick={() => router.push('/register')}
                                sx={{ py: 1.5 }}
                            >
                                Register as Employee
                            </Button>

                            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center', mt: 2 }}>
                                Need a company code? Contact your HR department
                            </Typography>
                        </Box>
                    </TabPanel>
                </Paper>
            </Box>
        </Box>
    );
}