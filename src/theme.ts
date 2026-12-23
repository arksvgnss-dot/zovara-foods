import { theme } from 'antd';
import type { ThemeConfig } from 'antd';

/**
 * Zovara Foods Brand Tokens (extracted from the official logo):
 *   - Deep Plum:         #501d3d
 *   - Terracotta Orange: #cb5423
 *   - Warm Ivory Cream:  #fdf7ec
 */

export const lightTheme: ThemeConfig = {
  algorithm: theme.defaultAlgorithm,
  token: {
    fontFamily: "'Poppins', sans-serif",
    colorPrimary: '#501d3d',
    colorInfo: '#501d3d',
    colorSuccess: '#501d3d',
    colorWarning: '#cb5423',
    colorBgBase: '#fdf7ec',
    colorBgContainer: 'rgba(255, 252, 246, 0.72)',
    colorBorder: 'rgba(80, 29, 61, 0.14)',
    colorText: '#321026',
    colorTextDescription: '#644458',
    borderRadius: 16,
  },
  components: {
    Button: {
      algorithm: true,
      colorPrimary: '#501d3d',
      colorBgContainer: 'rgba(255, 252, 246, 0.65)',
      borderRadius: 12,
    },
    Card: {
      colorBgContainer: 'rgba(255, 252, 246, 0.72)',
      colorBorderSecondary: 'rgba(80, 29, 61, 0.12)',
    },
    Drawer: {
      colorBgContainer: 'rgba(253, 247, 236, 0.96)',
    },
    Input: {
      colorBgContainer: 'rgba(255, 252, 246, 0.7)',
      colorBorder: 'rgba(80, 29, 61, 0.16)',
      activeBorderColor: '#cb5423',
    },
    Timeline: {
      itemPaddingBottom: 24,
    },
  },
};

export const darkTheme: ThemeConfig = {
  algorithm: theme.darkAlgorithm,
  token: {
    fontFamily: "'Poppins', sans-serif",
    colorPrimary: '#e06d3d',
    colorInfo: '#e06d3d',
    colorSuccess: '#e06d3d',
    colorWarning: '#e88b5a',
    colorBgBase: '#160711',
    colorBgContainer: 'rgba(54, 19, 41, 0.58)',
    colorBorder: 'rgba(253, 247, 236, 0.12)',
    colorText: '#fdf7ec',
    colorTextDescription: '#d8c2cc',
    borderRadius: 16,
  },
  components: {
    Button: {
      algorithm: true,
      colorPrimary: '#cb5423',
      colorBgContainer: 'rgba(64, 23, 49, 0.6)',
      borderRadius: 12,
    },
    Card: {
      colorBgContainer: 'rgba(54, 19, 41, 0.52)',
      colorBorderSecondary: 'rgba(253, 247, 236, 0.1)',
    },
    Drawer: {
      colorBgContainer: 'rgba(26, 9, 20, 0.96)',
    },
    Input: {
      colorBgContainer: 'rgba(54, 19, 41, 0.5)',
      colorBorder: 'rgba(253, 247, 236, 0.14)',
      activeBorderColor: '#e06d3d',
    },
    Timeline: {
      itemPaddingBottom: 24,
    },
  },
};
