// Static mock API for the Vue2 non-engine template.
// Converted from /src/mock/index.js (Vue3 Vite project).

(function (global) {
    const { users, roles, menus, dicts, operationLogs, loginLogs, dashboardStats } = global.mockData;

    // Simulate latency
    const delay = function (ms) {
        if (ms === undefined) ms = 200;
        return new Promise(function (resolve) {
            setTimeout(resolve, ms);
        });
    };

    // Unified response format
    const success = function (data, description) {
        if (description === undefined) description = '操作成功';
        return {
            succeed: 1,
            code: 200,
            description: description,
            data: data,
        };
    };

    const fail = function (description, code) {
        if (description === undefined) description = '操作失败';
        if (code === undefined) code = 400;
        return {
            succeed: 0,
            code: code,
            description: description,
            data: null,
        };
    };

    // Pagination helper (supports offset/limit or page/pageSize)
    const paginate = function (list, params) {
        if (!params) params = {};
        let offset, limit;
        if (params.offset !== undefined) {
            offset = params.offset || 0;
            limit = params.limit || 9;
        } else {
            const page = params.page || 1;
            const pageSize = params.pageSize || 10;
            offset = (page - 1) * pageSize;
            limit = pageSize;
        }

        return {
            list: list.slice(offset, offset + limit),
            count: list.length,
            total: list.length,
        };
    };

    function buildTree(flatList, parentId) {
        if (parentId === undefined) parentId = 0;
        return flatList
            .filter(function (item) {
                return item.parentId === parentId;
            })
            .map(function (item) {
                return Object.assign({}, item, { children: buildTree(flatList, item.id) });
            })
            .map(function (item) {
                if (item.children.length === 0) delete item.children;
                return item;
            });
    }

    // ==================== Mock API ====================
    global.mockApi = {
        // 登录
        login: async function (params) {
            await delay(300);
            const user = users.find(function (u) {
                return u.username === params.username && u.password === params.password;
            });

            if (user) {
                const password = user.password;
                const safeUser = Object.assign({}, user);
                delete safeUser.password;
                // eslint-disable-next-line no-unused-vars
                void password;
                return success(safeUser);
            }
            return fail('用户名或密码错误');
        },

        // 获取用户权限标识
        getPermissions: async function (userId) {
            await delay(100);
            const user = users.find(function (u) {
                return u.id === userId;
            });
            if (!user) return success([]);

            const role = roles.find(function (r) {
                return r.id === user.roleId;
            });
            if (!role) return success([]);

            const perms = menus
                .filter(function (m) {
                    return role.menuIds.includes(m.id) && m.permission;
                })
                .map(function (m) {
                    return m.permission;
                });
            return success(perms);
        },

        // 获取导航菜单树
        getNavTree: async function () {
            await delay(100);
            const visibleMenus = menus.filter(function (m) {
                return m.isShow && m.type !== 2;
            });
            return success(buildTree(visibleMenus));
        },

        // 获取路由树（含隐藏菜单）
        getRouteTree: async function () {
            await delay(100);
            const routeMenus = menus.filter(function (m) {
                return m.type === 1 && m.component;
            });
            return success(routeMenus);
        },

        // ---- 用户管理 ----
        getUserList: async function (params) {
            if (!params) params = {};
            await delay(200);
            let list = users.slice();

            const searchKey = params.searchKey || {};
            if (searchKey.username) list = list.filter(function (u) { return u.username.includes(searchKey.username); });
            if (searchKey.email) list = list.filter(function (u) { return u.email && u.email.includes(searchKey.email); });
            if (searchKey.phone) list = list.filter(function (u) { return u.phone && u.phone.includes(searchKey.phone); });

            // Compatible with old mode
            if (params.username) list = list.filter(function (u) { return u.username.includes(params.username); });

            if (params.status !== undefined && params.status !== '') {
                list = list.filter(function (u) { return u.status === Number(params.status); });
            }

            // Add role name
            list = list.map(function (u) {
                const role = roles.find(function (r) { return r.id === u.roleId; });
                return Object.assign({}, u, {
                    roleName: role ? role.name : '',
                    roleNames: role ? role.name : '',
                    roleIds: role ? [role.id] : [],
                });
            });

            return success(paginate(list, params));
        },

        saveUser: async function (data) {
            await delay(200);
            if (!data.id) {
                data.id = users.length + 1;
            }
            return success(data, data.id ? '更新成功' : '新增成功');
        },

        deleteUser: async function (id) {
            await delay(200);
            return success(null, '删除成功');
        },

        resetPassword: async function (id) {
            await delay(200);
            return success(null, '密码已重置为 111111');
        },

        // ---- 角色管理 ----
        getRoleList: async function (params) {
            if (!params) params = {};
            await delay(200);
            let list = roles.slice();

            const searchKey = params.searchKey || {};
            if (searchKey.name) list = list.filter(function (r) { return r.name.includes(searchKey.name); });
            if (searchKey.code) list = list.filter(function (r) { return r.code && r.code.includes(searchKey.code); });

            if (params.name) list = list.filter(function (r) { return r.name.includes(params.name); });

            return success(paginate(list, params));
        },

        getAllRoles: async function () {
            await delay(100);
            return success(
                roles.map(function (r) {
                    return { id: r.id, name: r.name, remark: r.name };
                })
            );
        },

        saveRole: async function (data) {
            await delay(200);
            if (!data.id) data.id = roles.length + 1;
            return success(data, data.id ? '更新成功' : '新增成功');
        },

        deleteRole: async function (id) {
            await delay(200);
            return success(null, '删除成功');
        },

        // ---- 菜单管理 ----
        getMenuList: async function () {
            await delay(200);
            return success(buildTree(menus));
        },

        getMenuFlatList: async function () {
            await delay(100);
            return success(menus);
        },

        saveMenu: async function (data) {
            await delay(200);
            return success(data, data.id ? '更新成功' : '新增成功');
        },

        deleteMenu: async function (id) {
            await delay(200);
            return success(null, '删除成功');
        },

        // ---- 字典管理 ----
        getDictList: async function (params) {
            if (!params) params = {};
            await delay(200);
            let list = dicts.slice();

            const searchKey = params.searchKey || {};
            if (searchKey.type) list = list.filter(function (d) { return d.type.includes(searchKey.type); });
            if (searchKey.label) list = list.filter(function (d) { return d.label.includes(searchKey.label); });

            if (params.type) list = list.filter(function (d) { return d.type === params.type; });

            return success(paginate(list, params));
        },

        saveDict: async function (data) {
            await delay(200);
            if (!data.id) data.id = dicts.length + 1;
            return success(data, data.id ? '更新成功' : '新增成功');
        },

        deleteDict: async function (id) {
            await delay(200);
            return success(null, '删除成功');
        },

        // ---- 日志 ----
        getOperationLogs: async function (params) {
            if (!params) params = {};
            await delay(200);
            let list = operationLogs.slice();

            const searchKey = params.searchKey || {};
            if (searchKey.username) list = list.filter(function (l) { return l.username.includes(searchKey.username); });
            if (searchKey.operation) list = list.filter(function (l) { return l.operation.includes(searchKey.operation); });

            if (params.username) list = list.filter(function (l) { return l.username.includes(params.username); });

            return success(paginate(list, params));
        },

        getLoginLogs: async function (params) {
            if (!params) params = {};
            await delay(200);
            let list = loginLogs.slice();

            const searchKey = params.searchKey || {};
            if (searchKey.username) list = list.filter(function (l) { return l.username.includes(searchKey.username); });
            if (searchKey.ip) list = list.filter(function (l) { return l.ip.includes(searchKey.ip); });

            if (params.username) list = list.filter(function (l) { return l.username.includes(params.username); });

            return success(paginate(list, params));
        },

        // ---- 仪表盘 ----
        getDashboardStats: async function () {
            await delay(150);
            return success(dashboardStats);
        },
    };
})(window);

