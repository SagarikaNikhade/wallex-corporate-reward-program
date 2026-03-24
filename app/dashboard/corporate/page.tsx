'use client';

import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  Button,
  IconButton,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  useTheme,
  alpha,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Tab,
  Tabs,
  Menu,
  MenuItem,
  Tooltip,
  Stack,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  People as PeopleIcon,
  EmojiEvents as RewardIcon,
  AttachMoney as MoneyIcon,
  Assignment as TaskIcon,
  MoreVert as MoreIcon,
  Download as DownloadIcon,
  Refresh as RefreshIcon,
  Add as AddIcon,
  Business as BusinessIcon,
  Star as StarIcon,
  CalendarToday as CalendarIcon,
  CheckCircle as CheckCircleIcon,
  Pending as PendingIcon,
  Warning as WarningIcon,
  ArrowUpward as ArrowUpIcon,
  ArrowDownward as ArrowDownIcon,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { motion } from 'framer-motion';
import { useUser } from '@/contexts/UserContext';

// Mock data for charts
const revenueData = [
  { month: 'Jan', revenue: 45000, rewards: 28000 },
  { month: 'Feb', revenue: 52000, rewards: 32000 },
  { month: 'Mar', revenue: 48000, rewards: 30000 },
  { month: 'Apr', revenue: 61000, rewards: 38000 },
  { month: 'May', revenue: 55000, rewards: 35000 },
  { month: 'Jun', revenue: 67000, rewards: 42000 },
  { month: 'Jul', revenue: 72000, rewards: 45000 },
  { month: 'Aug', revenue: 68000, rewards: 43000 },
  { month: 'Sep', revenue: 75000, rewards: 48000 },
  { month: 'Oct', revenue: 82000, rewards: 52000 },
  { month: 'Nov', revenue: 78000, rewards: 49000 },
  { month: 'Dec', revenue: 91000, rewards: 58000 },
];

const departmentData = [
  { name: 'Engineering', value: 35, color: '#6366f1' },
  { name: 'Sales', value: 25, color: '#10b981' },
  { name: 'Marketing', value: 20, color: '#f59e0b' },
  { name: 'HR', value: 10, color: '#ef4444' },
  { name: 'Finance', value: 10, color: '#8b5cf6' },
];

const recentActivities = [
  {
    id: 1,
    user: 'John Smith',
    action: 'claimed a reward',
    reward: 'Gift Card - $50',
    points: 500,
    time: '5 minutes ago',
    avatar: 'J',
    type: 'claim',
  },
  {
    id: 2,
    user: 'Sarah Johnson',
    action: 'received recognition',
    reward: 'Employee of the Month',
    points: 1000,
    time: '1 hour ago',
    avatar: 'S',
    type: 'recognition',
  },
  {
    id: 3,
    user: 'Michael Chen',
    action: 'completed task',
    reward: 'Project Completion Bonus',
    points: 300,
    time: '3 hours ago',
    avatar: 'M',
    type: 'task',
  },
  {
    id: 4,
    user: 'Emily Brown',
    action: 'joined the team',
    reward: 'Welcome Bonus',
    points: 200,
    time: '1 day ago',
    avatar: 'E',
    type: 'join',
  },
];

const topPerformers = [
  { name: 'John Smith', points: 2450, department: 'Engineering', trend: '+12%' },
  { name: 'Sarah Johnson', points: 2100, department: 'Engineering', trend: '+8%' },
  { name: 'Michael Chen', points: 1850, department: 'Product', trend: '+15%' },
  { name: 'Emily Brown', points: 1700, department: 'Marketing', trend: '+5%' },
  { name: 'David Wilson', points: 1600, department: 'Sales', trend: '+10%' },
];

const upcomingEvents = [
  { title: 'Quarterly Review', date: 'Mar 25, 2024', time: '2:00 PM', type: 'meeting' },
  { title: 'Reward Distribution', date: 'Mar 28, 2024', time: '10:00 AM', type: 'reward' },
  { title: 'Team Building', date: 'Apr 5, 2024', time: '9:00 AM', type: 'event' },
  { title: 'Performance Review', date: 'Apr 10, 2024', time: '3:00 PM', type: 'review' },
];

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
      id={`dashboard-tabpanel-${index}`}
      aria-labelledby={`dashboard-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

export default function CorporateDashboard() {
  const theme = useTheme();
  const { user } = useUser();
  const [tabValue, setTabValue] = useState(0);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [loading, setLoading] = useState(false);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // Stats cards data
  const stats = [
    {
      title: 'Total Employees',
      value: '156',
      change: '+12%',
      trend: 'up',
      icon: PeopleIcon,
      color: '#6366f1',
      bgColor: alpha('#6366f1', 0.1),
    },
    {
      title: 'Active Rewards',
      value: '24',
      change: '+5%',
      trend: 'up',
      icon: RewardIcon,
      color: '#10b981',
      bgColor: alpha('#10b981', 0.1),
    },
    {
      title: 'Total Points Distributed',
      value: '45,230',
      change: '+18%',
      trend: 'up',
      icon: MoneyIcon,
      color: '#f59e0b',
      bgColor: alpha('#f59e0b', 0.1),
    },
    {
      title: 'Pending Approvals',
      value: '8',
      change: '-2%',
      trend: 'down',
      icon: TaskIcon,
      color: '#ef4444',
      bgColor: alpha('#ef4444', 0.1),
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom fontWeight="700" sx={{ color: theme.palette.text.primary }}>
            Welcome back, {user?.name?.split(' ')[0] || 'Admin'}! 👋
          </Typography>
          <Typography variant="body1" sx={{ color: theme.palette.text.secondary }}>
            Here's what's happening with your organization today.
          </Typography>
        </Box>
      </motion.div>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                sx={{
                  height: '100%',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: theme.shadows[8],
                  },
                }}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Avatar sx={{ bgcolor: stat.bgColor, color: stat.color }}>
                      <stat.icon />
                    </Avatar>
                    <Chip
                      label={stat.change}
                      size="small"
                      icon={stat.trend === 'up' ? <ArrowUpIcon sx={{ fontSize: 12 }} /> : <ArrowDownIcon sx={{ fontSize: 12 }} />}
                      sx={{
                        bgcolor: stat.trend === 'up' ? alpha('#10b981', 0.1) : alpha('#ef4444', 0.1),
                        color: stat.trend === 'up' ? '#10b981' : '#ef4444',
                        fontWeight: 600,
                      }}
                    />
                  </Box>
                  <Typography variant="h3" fontWeight="700" sx={{ mb: 1, color: theme.palette.text.primary }}>
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                    {stat.title}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={handleTabChange}>
          <Tab label="Overview" />
          <Tab label="Analytics" />
          <Tab label="Rewards" />
          <Tab label="Employees" />
        </Tabs>
      </Box>

      {/* Overview Tab */}
      <TabPanel value={tabValue} index={0}>
        <Grid container spacing={3}>
          {/* Revenue Chart */}
          <Grid size={{ xs: 12, md: 8 }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h6" fontWeight="600">
                      Revenue & Rewards Overview
                    </Typography>
                    <Box>
                      <Tooltip title="Download Report">
                        <IconButton size="small">
                          <DownloadIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Refresh">
                        <IconButton size="small">
                          <RefreshIcon />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Box>
                  <ResponsiveContainer width="100%" height={350}>
                    <AreaChart data={revenueData}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={theme.palette.primary.main} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={theme.palette.primary.main} stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorRewards" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={theme.palette.secondary.main} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={theme.palette.secondary.main} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
                      <XAxis dataKey="month" stroke={theme.palette.text.secondary} />
                      <YAxis stroke={theme.palette.text.secondary} />
                      <RechartsTooltip
                        contentStyle={{
                          backgroundColor: theme.palette.background.paper,
                          border: `1px solid ${theme.palette.divider}`,
                          borderRadius: 8,
                        }}
                      />
                      <Legend />
                      <Area type="monotone" dataKey="revenue" stroke={theme.palette.primary.main} fill="url(#colorRevenue)" name="Revenue ($)" />
                      <Area type="monotone" dataKey="rewards" stroke={theme.palette.secondary.main} fill="url(#colorRewards)" name="Rewards ($)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>

          {/* Department Distribution */}
          <Grid size={{ xs: 12, md: 4 }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Typography variant="h6" fontWeight="600" gutterBottom>
                    Department Distribution
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={departmentData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={5}
                        dataKey="value"
                        label={({ name, percent }) => {
                          if (percent === undefined) return name;
                          return `${name} ${(percent * 100).toFixed(0)}%`;
                        }}
                        labelLine={false}
                      >
                        {departmentData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <RechartsTooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>

          {/* Recent Activity */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6" fontWeight="600" gutterBottom>
                  Recent Activity
                </Typography>
                <List>
                  {recentActivities.map((activity) => (
                    <ListItem key={activity.id} sx={{ px: 0 }}>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), color: theme.palette.primary.main }}>
                          {activity.avatar}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Typography variant="body2">
                            <strong>{activity.user}</strong> {activity.action}{' '}
                            <strong>{activity.reward}</strong>
                          </Typography>
                        }
                        secondary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                            <Chip label={`${activity.points} pts`} size="small" sx={{ height: 20, fontSize: '0.7rem' }} />
                            <Typography variant="caption" color="text.secondary">
                              {activity.time}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
                <Button fullWidth variant="text" sx={{ mt: 2 }}>
                  View All Activity
                </Button>
              </CardContent>
            </Card>
          </Grid>

          {/* Top Performers */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="h6" fontWeight="600">
                    Top Performers
                  </Typography>
                  <IconButton size="small" onClick={handleMenuOpen}>
                    <MoreIcon />
                  </IconButton>
                  <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                    <MenuItem onClick={handleMenuClose}>This Month</MenuItem>
                    <MenuItem onClick={handleMenuClose}>This Quarter</MenuItem>
                    <MenuItem onClick={handleMenuClose}>This Year</MenuItem>
                  </Menu>
                </Box>
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Employee</TableCell>
                        <TableCell align="right">Points</TableCell>
                        <TableCell align="right">Trend</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {topPerformers.map((performer, index) => (
                        <TableRow key={index} hover>
                          <TableCell>
                            <Box>
                              <Typography variant="body2" fontWeight="500">
                                {performer.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {performer.department}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell align="right">
                            <Typography variant="body2" fontWeight="600">
                              {performer.points}
                            </Typography>
                          </TableCell>
                          <TableCell align="right">
                            <Chip
                              label={performer.trend}
                              size="small"
                              icon={<ArrowUpIcon sx={{ fontSize: 12 }} />}
                              sx={{
                                bgcolor: alpha('#10b981', 0.1),
                                color: '#10b981',
                                height: 24,
                              }}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Grid>

          {/* Upcoming Events */}
          <Grid size={{ xs: 12 }}>
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight="600" gutterBottom>
                  Upcoming Events
                </Typography>
                <Grid container spacing={2}>
                  {upcomingEvents.map((event, index) => (
                    <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                      <Paper
                        variant="outlined"
                        sx={{
                          p: 2,
                          textAlign: 'center',
                          transition: 'all 0.2s',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: theme.shadows[4],
                          },
                        }}
                      >
                        <Avatar
                          sx={{
                            mx: 'auto',
                            mb: 2,
                            bgcolor: alpha(theme.palette.primary.main, 0.1),
                            color: theme.palette.primary.main,
                          }}
                        >
                          <CalendarIcon />
                        </Avatar>
                        <Typography variant="subtitle2" fontWeight="600">
                          {event.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" display="block">
                          {event.date}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {event.time}
                        </Typography>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>

      {/* Analytics Tab */}
      <TabPanel value={tabValue} index={1}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12 }}>
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight="600" gutterBottom>
                  Monthly Performance
                </Typography>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
                    <XAxis dataKey="month" stroke={theme.palette.text.secondary} />
                    <YAxis stroke={theme.palette.text.secondary} />
                    <RechartsTooltip
                      contentStyle={{
                        backgroundColor: theme.palette.background.paper,
                        border: `1px solid ${theme.palette.divider}`,
                      }}
                    />
                    <Legend />
                    <Bar dataKey="revenue" fill={theme.palette.primary.main} name="Revenue ($)" />
                    <Bar dataKey="rewards" fill={theme.palette.secondary.main} name="Rewards ($)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>

      {/* Rewards Tab */}
      <TabPanel value={tabValue} index={2}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12 }}>
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight="600" gutterBottom>
                  Reward Distribution
                </Typography>
                <Typography color="text.secondary">
                  Reward management features coming soon...
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>

      {/* Employees Tab */}
      <TabPanel value={tabValue} index={3}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12 }}>
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight="600" gutterBottom>
                  Employee Overview
                </Typography>
                <Typography color="text.secondary">
                  Employee management features coming soon...
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>

      {/* Quick Actions */}
      <Box sx={{ position: 'fixed', bottom: 24, right: 24 }}>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          sx={{ borderRadius: 2 }}
        >
          Quick Actions
        </Button>
      </Box>
    </Box>
  );
}